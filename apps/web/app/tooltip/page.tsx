// import CodeExample from "@/components/CodeExample";
import { Tooltip } from "@repo/display";
import CodeExample from "../../components/CodeExample";

const tooltipCode = `
import { Tooltip } from "@repo/display";

<Tooltip content="Hello world">
  <button>Hover me</button>
</Tooltip>
`;

export default function TooltipPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-semibold">Tooltip</h1>

            <Tooltip content="Hello world">
                <button className="rounded bg-neutral-900 px-4 py-2 text-white">
                    Hover me
                </button>
            </Tooltip>

            <div>
                <CodeExample code={tooltipCode} />
            </div>
        </div>
    );
}
