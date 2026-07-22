import React from "react";
import { Megaphone, Plus, Eye, Send, Sparkles } from "lucide-react";
import { MARKETING } from "../data/mockData";
import { Card, SectionTitle, Button, Table, Row, Td, Badge } from "../components/common/Primitives";

export function MarketingPage({ notify }) {
  return (
    <div className="space-y-5">
      <Card noPad>
        <div className="p-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100">Marketing & Campaign Center</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Promotional banners, SMS alerts & Email broadcasts</p>
          </div>
          <Button variant="primary" size="sm" icon={Plus} onClick={() => notify("New campaign wizard launched")}>
            Launch Campaign
          </Button>
        </div>

        <div className="p-5">
          <Table headers={["Campaign Name", "Channel", "Reach / Impressions", "Clicks", "Conversions", "Status", "Actions"]}>
            {MARKETING.map((m) => (
              <Row key={m.id}>
                <Td className="font-bold text-xs text-slate-800 dark:text-slate-100">{m.name}</Td>
                <Td className="text-xs">{m.channel}</Td>
                <Td className="font-bold text-xs">{m.impressions}</Td>
                <Td className="text-xs">{m.clicks}</Td>
                <Td className="font-bold text-xs text-emerald-600 dark:text-emerald-400">{m.conversions} orders</Td>
                <Td><Badge status={m.status} /></Td>
                <Td>
                  <Button variant="ghost" size="sm" icon={Eye} onClick={() => notify(`Analytics for ${m.name}`)}>
                    Metrics
                  </Button>
                </Td>
              </Row>
            ))}
          </Table>
        </div>
      </Card>
    </div>
  );
}
