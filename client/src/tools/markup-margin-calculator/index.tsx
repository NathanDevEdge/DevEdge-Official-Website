import { defineTool } from "../types";
import MarkupMarginCalculator from "./MarkupMarginCalculator";

function About() {
    return (
        <>
            <h2>How to use the markup vs margin calculator</h2>
            <ol>
                <li>
                    <strong>Pick what you already know.</strong> Your usual markup, the margin you want to make, or a sell price you're checking.
                </li>
                <li>
                    <strong>Enter your cost, ex GST.</strong> What the item, the materials or the whole job costs you before GST.
                </li>
                <li>
                    <strong>Enter the other number.</strong> The calculator shows the sell price, the profit, the markup and the margin together,
                    plus the price including 10% GST.
                </li>
            </ol>
            <p>Nothing you type is sent anywhere. It all runs in your browser.</p>

            <h2>Markup and margin are not the same number</h2>
            <p>
                Both describe the same profit, but they measure it against different things. <strong>Markup</strong> compares the profit with
                what the item cost you. <strong>Margin</strong> compares the same profit with what you sold it for. Because the sell price is
                always bigger than the cost, the margin is always the smaller of the two numbers.
            </p>
            <table>
                <thead>
                    <tr>
                        <th>Measure</th>
                        <th>Formula</th>
                        <th>$100 cost, sold for $150</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Profit</td>
                        <td>Sell price − cost</td>
                        <td>$50</td>
                    </tr>
                    <tr>
                        <td>Markup</td>
                        <td>Profit ÷ cost × 100</td>
                        <td>50%</td>
                    </tr>
                    <tr>
                        <td>Margin</td>
                        <td>Profit ÷ sell price × 100</td>
                        <td>33.3%</td>
                    </tr>
                </tbody>
            </table>

            <h2>Why mixing them up costs money</h2>
            <p>
                Say you want a 30% margin, and you add 30% to your costs. On a $1,000 job that gives a $1,300 price and $300 of profit. But
                $300 out of $1,300 is a 23% margin, not 30%. To really keep 30% of the price, you need to charge about $1,429. That's $129 left
                on the table on every $1,000 of cost, and across a year of quotes it adds up fast.
            </p>
            <p>
                It goes wrong the other way too. Suppliers and wholesalers often quote margins, while tradies usually think in markup. If a
                supplier tells you a product is sold at "a 40% margin" and you read it as markup, you'll underestimate what they're making.
            </p>

            <h2>Converting between markup and margin</h2>
            <p>If you only have one of the numbers, these formulas switch between them:</p>
            <ul>
                <li>
                    <strong>Margin from markup:</strong> markup ÷ (100 + markup) × 100. A 25% markup is 25 ÷ 125 = a 20% margin.
                </li>
                <li>
                    <strong>Markup from margin:</strong> margin ÷ (100 − margin) × 100. A 20% margin is 20 ÷ 80 = a 25% markup.
                </li>
                <li>
                    <strong>Price for a target margin:</strong> cost ÷ (1 − margin). For a 30% margin on $1,000: 1,000 ÷ 0.7 = $1,428.57.
                </li>
            </ul>
            <p>
                A margin can never reach 100%, because that would mean the item cost nothing. A markup has no ceiling: a 200% markup means
                you charge three times your cost.
            </p>

            <h2>Where GST fits in</h2>
            <p>
                Work out markup and margin on prices <strong>excluding GST</strong>. If you're registered for GST, the 10% you collect belongs to
                the ATO, not to you, so it isn't profit. The calculator adds GST on top at the end, so you can see the price your customer
                actually pays.
            </p>

            <h2>Gross margin is not the money you take home</h2>
            <p>
                The margin here is gross margin: what's left after the direct cost of the item or job. Your wages, rent, vehicles, insurance,
                software and time spent quoting all come out of that gross profit. That's why most businesses need a healthy gross margin just
                to break even. If you don't know what yours needs to be, your accountant or bookkeeper can work it out from last year's figures.
            </p>

            <h2>Getting it right on every quote</h2>
            <p>
                The safest way to stop markup and margin mix-ups is to stop doing the sums by hand. A quoting system or a properly set-up CRM can
                apply your markup or target margin to every line automatically, show the margin before a quote goes out, and flag jobs that fall
                below your minimum. That's the kind of thing we set up in our{" "}
                <a href="/services/crm-erp-systems">CRM and ERP systems</a> work.
            </p>
        </>
    );
}

export default defineTool({
    slug: "markup-margin-calculator",
    name: "Markup vs Margin Calculator",
    linkText: "Markup vs margin calculator by DevEdge",
    categories: ["business-finance", "trade-installer"],
    summary: "Work out your sell price, profit, markup and margin from your cost, with GST added for Australian prices.",
    tagline:
        "Enter your cost and your markup, margin or sell price, and see all four numbers side by side, plus the price with GST. Free, no sign-up.",
    seoTitle: "Markup vs Margin Calculator (with GST) | DevEdge",
    seoDescription:
        "Free markup vs margin calculator for Australian businesses. Enter your cost and markup, margin or sell price to see profit, both percentages and the price inc GST.",
    launched: "2026-12-01",
    featured: true,
    Component: MarkupMarginCalculator,
    About,
    faqs: [
        {
            q: "What's the difference between markup and margin?",
            a: "Markup is profit as a percentage of your cost. Margin is the same profit as a percentage of your sell price. A $100 item sold for $150 has a 50% markup but a 33.3% margin.",
        },
        {
            q: "How do I convert markup to margin?",
            a: "Divide the markup by 100 plus the markup, then multiply by 100. A 25% markup is 25 ÷ 125 × 100 = 20% margin.",
        },
        {
            q: "How do I convert margin to markup?",
            a: "Divide the margin by 100 minus the margin, then multiply by 100. A 20% margin is 20 ÷ 80 × 100 = 25% markup.",
        },
        {
            q: "What markup gives a 30% margin?",
            a: "About 42.9%. To get the sell price directly, divide your cost by 0.7. A $1,000 cost needs a $1,428.57 price (ex GST) for a 30% margin.",
        },
        {
            q: "Should markup and margin include GST?",
            a: "No. Work them out on prices excluding GST, because the GST you collect is paid to the ATO and isn't profit. The calculator adds 10% GST at the end so you can see the price your customer pays.",
        },
        {
            q: "Can a margin be more than 100%?",
            a: "No. Margin is a share of the sell price, so 100% would mean the item cost nothing. Markup can go above 100%: a 100% markup doubles your cost.",
        },
        {
            q: "Can I put this calculator on my own website?",
            a: "Yes. Scroll to \"Embed this tool\", pick light or dark and your brand colour, and paste the code into your site. It's free, sets no cookies and resizes itself.",
        },
    ],
    related: {
        service: "crm-erp-systems",
        tools: ["decking-calculator", "utm-builder"],
    },
    embedHeight: 820,
});
