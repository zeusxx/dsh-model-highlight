import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = name => readFileSync(new URL("../" + name, import.meta.url), "utf8");
const key = "dsh-model-highlight.preferences.v1";
const daily = { provider: "deepseek-account", model: "deepseek-flash", reasoningEffort: "max" };
const selected = { provider: "openai-codex", model: "gpt-6.2-sol", reasoningEffort: "high" };
const groups = [{ id: daily.provider, models: [{ id: daily.model, name: "Flash",
  reasoning: { efforts: [{ id: "max", name: "Max" }], defaultEffort: "max" } }] }];

function host({ stored, current = selected, catalog = groups, pending = null, result = { ok:true } } = {}) {
  const slots = new Map(), disposed = [], choices = [], failures = [];
  let style, listener, dismissed = 0;
  const react = {
    createElement: (type, props, ...children) => ({ type, props, children }),
    useState: v => [v, () => {}], useLayoutEffect() {}, useRef: current => ({current}),
    useSyncExternalStore: (_, snapshot) => snapshot()
  };
  const dir = {
    store: { getSnapshot: () => ({ current, groups: catalog, pending }) },
    async select(value) { choices.push({...value}); return result; }
  };
  const ctx = {
    effect(fn) { disposed.push(fn()); },
    slots: {
      inject(slot, callback) { callback(); },
      register(meta, component) { slots.set(meta.name, {meta,component}); }
    },
    modelDirectories: { directoryFor: () => dir },
    locale: { resolveText: label => label }
  };
  const window = {
    addEventListener(type, fn) { assert.equal(type,"storage"); listener = fn; },
    removeEventListener(type, fn) { assert.equal(listener,fn); listener = undefined; },
    __ModuleLoader__: { load({id,factory}) {
      assert.equal(id, "dsh-model-highlight");
      factory(name => {
        if (name === "react") return react;
        assert.equal(name, "@deepseek-ai/dsh-client-ui-primitives");
        return { Tag: "Tag" };
      }).apply(ctx);
    }}
  };
  const document = {
    documentElement: {lang:"en"},
    head: {appendChild(el) {style=el;}},
    createElement: () => ({remove() {style=undefined;}})
  };
  runInNewContext(read("client.js"), {
    window, document,
    localStorage: {
      getItem: k => {assert.equal(k,key);return stored;},
      setItem(k, v) {assert.equal(k,key); stored = v;}
    }
  });
  const render = (name,props) => {
    const {meta,component} = slots.get("conversation.input.model."+name);
    return component({...meta.inject("test"), ...props});
  };
  const label = (s,placement="trigger") => render("label", {
    provider: {id:s.provider}, model:{id:s.model, name:s.model}, placement
  });
  const menu = () => render("options", {
    reportFailure: msg => failures.push(msg), dismiss: () => dismissed++
  });
  return { label, choices, failures, menu, dismissed: () => dismissed,
    change: prefs => listener({key,newValue:JSON.stringify(prefs)}),
    cleanup() { assert.ok(style.textContent.includes(".dmh-trigger")); disposed.forEach(fn=>fn());
      assert.equal(style,undefined); assert.equal(listener,undefined); }
  };
}

test("the two UI slots load and clean up without a separate runtime dependency", () => {
  const pkg=JSON.parse(read("package.json"));
  assert.equal(pkg.dsh.bundle.patch,"./cordis.patch.yml");
  assert.equal(pkg.dsh.client.platform,"web");
  assert.deepEqual(Object.keys(pkg.dependencies || {}),[]);
  const app=host();
  app.label(selected); app.menu(); app.cleanup();
  assert.deepEqual(app.choices,[]);
});

test("the model author survives routing through a gateway", () => {
  const app=host();
  const authors = ["deepseek","openai","anthropic","google","qwen","moonshotai","stepfun","z-ai","xiaomi","minimax","inclusionai"];
  for(const id of [...authors,"other"]) {
    const entry = app.label({provider:"openrouter",model:id+"/example"});
    assert.equal(entry.props["data-brand"],id);
    assert.equal(entry.children[0].type,"svg");
  }
  assert.equal(app.label(selected).props["data-brand"],"openai");
  assert.equal(app.label({...selected,provider:"gateway",model:"claude-4"}).props["data-brand"],"anthropic");
});

test("the same model on another route is highlighted, an effort change alone is quiet", () => {
  const app=host({stored:"broken JSON"});
  assert.equal(app.label({...daily,reasoningEffort:"high"}).props["data-mark"],undefined);
  assert.equal(app.label({...daily,provider:"deepseek-official"}).props["data-mark"],"highlight");
  assert.equal(app.label({...daily,model:"deepseek-v4-pro"}).props["data-mark"],"highlight");
  assert.equal(app.label(selected,"option").props["data-mark"],undefined);
  assert.deepEqual(app.choices,[]);
});

test("mode and daily selection changes in a second window update the label", () => {
  const app=host();
  app.change({mode:"logo",daily});
  assert.equal(app.label(selected).props["data-mark"],undefined);
  app.change({mode:"edge",daily});
  assert.equal(app.label(selected).props["data-mark"],"edge");
  app.change({mode:"highlight",daily:selected});
  assert.equal(app.label(selected).props["data-mark"],undefined);
  assert.equal(app.label(daily).props["data-mark"],"highlight");
});

test("return is explicit and restores the saved provider, model and effort", async () => {
  const app=host();
  const back=app.menu().children[0];
  assert.equal(back.type,"button");
  assert.deepEqual(app.choices,[]);
  await back.props.onClick();
  assert.deepEqual(app.choices,[daily]);
  assert.equal(app.dismissed(),1);
});

test("an unavailable daily route cannot silently select a substitute", () => {
  const app=host({catalog:[{...groups[0],id:"other-account"}]});
  const back=app.menu().children[0];
  assert.equal(back.type,"span");
  assert.equal(back.props.onClick,undefined);
  assert.deepEqual(app.choices,[]);
});

test("a retired effort falls back only to the chosen model's default", async () => {
  const stored=JSON.stringify({mode:"highlight",daily:{...daily,reasoningEffort:"retired"}});
  const app=host({stored});
  await app.menu().children[0].props.onClick();
  assert.deepEqual(app.choices,[daily]);
});

test("a pending change disables a second switch", async () => {
  const app=host({pending:selected});
  const back=app.menu().children[0];
  assert.equal(back.props.disabled,true);
  await back.props.onClick();
  assert.deepEqual(app.choices,[]);
});

test("a failed selection leaves the menu available and reports the host error", async () => {
  const app=host({result:{ok:false,error:{message:"Route unavailable"}}});
  await app.menu().children[0].props.onClick();
  assert.deepEqual(app.failures,["Route unavailable"]);
  assert.equal(app.dismissed(),0);
});
