"use client";

import { useEffect, useRef, useState } from "react";
import { ToolPageLayout } from "@/components/ToolPageLayout";
import { ToolHeader } from "@/components/ToolHeader";
import { Copy as CopyIcon, Pilcrow } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { WHITESPACE_CHARS, type WhitespaceGroup } from "@/lib/whitespace";

const GROUP_ORDER: WhitespaceGroup[] = ["lineBreaks", "spaces", "zeroWidth"];
const COPIED_RESET_MS = 1200;

export default function WhitespaceCopierPage() {
	const { t } = useI18n();
	const [copiedCode, setCopiedCode] = useState<string | null>(null);
	const timerRef = useRef<number | null>(null);

	useEffect(
		() => () => {
			if (timerRef.current !== null) window.clearTimeout(timerRef.current);
		},
		[],
	);

	const copyChar = (char: string, code: string) => {
		navigator.clipboard
			.writeText(char)
			.then(() => {
				setCopiedCode(code);
				if (timerRef.current !== null) window.clearTimeout(timerRef.current);
				timerRef.current = window.setTimeout(
					() => setCopiedCode(null),
					COPIED_RESET_MS,
				);
			})
			.catch(() => toast.error(t("common.copyFailed")));
	};

	return (
		<ToolPageLayout
			header={
				<ToolHeader
					icon={<Pilcrow aria-hidden className="h-5 w-5" />}
					title={t("tools.whitespaceCopier.title")}
				/>
			}
			footer={
				<p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
					{t("tools.whitespaceCopier.footerNote")}
				</p>
			}
		>
			<div className="space-y-6">
				{GROUP_ORDER.map((group) => {
					const entries = WHITESPACE_CHARS.filter((entry) => entry.group === group);
					return (
						<section key={group} className="space-y-3">
							<div className="flex items-center justify-between border border-ink bg-muted px-3 py-1.5">
								<h2 className="font-mono text-[10px] uppercase tracking-[0.08em]">
									{`/// ${t(`tools.whitespaceCopier.groups.${group}`)}`}
								</h2>
								<span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
									{t("tools.whitespaceCopier.groupCount", {
										count: String(entries.length).padStart(2, "0"),
									})}
								</span>
							</div>
							<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
								{entries.map((entry) => {
									const copied = copiedCode === entry.code;
									return (
										<div
											key={entry.code}
											onClick={() => copyChar(entry.char, entry.code)}
											className="group flex cursor-pointer flex-col border border-ink bg-card transition-colors hover:bg-muted"
										>
											<div className="flex items-center gap-3 border-b border-ink p-3">
												<div className="grid h-12 w-12 shrink-0 place-items-center border border-ink bg-paper font-mono text-lg">
													{entry.glyph}
												</div>
												<div className="min-w-0">
													<p className="truncate font-sans text-sm font-bold uppercase tracking-[-0.02em]">
														{entry.name}
													</p>
													<p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
														{`U+${entry.code}`}
													</p>
												</div>
											</div>
											<div className="space-y-2 p-3">
												<div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
													<span>{t("tools.whitespaceCopier.utf8Label")}</span>
													<span>{entry.utf8}</span>
												</div>
												<div className="flex items-center gap-2">
													<div className="h-1.5 flex-1 bg-muted">
														<div
															aria-hidden
															className="h-full bg-ink"
															style={{ width: `${Math.min(entry.emWidth / 4, 1) * 100}%` }}
														/>
													</div>
													<span className="w-28 shrink-0 text-right font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
														{entry.widthLabel}
													</span>
												</div>
											</div>
											<div className="mt-auto flex items-center justify-between gap-2 border-t border-ink px-3 py-2">
												<span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
													{t("tools.whitespaceCopier.clickHint")}
												</span>
												<button
													type="button"
													onClick={(event) => {
														event.stopPropagation();
														copyChar(entry.char, entry.code);
													}}
													aria-label={t("tools.whitespaceCopier.copyAria", {
														name: entry.name,
														code: entry.code,
													})}
													className={cn(
														"flex items-center gap-1.5 border border-ink px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hazard",
														copied
															? "animate-in zoom-in-95 fade-in bg-ink text-paper duration-150"
															: "bg-transparent text-foreground group-hover:bg-ink group-hover:text-paper",
													)}
												>
													<CopyIcon aria-hidden className="h-3 w-3" />
													{copied
														? t("tools.whitespaceCopier.copiedLabel")
														: t("common.copy")}
												</button>
											</div>
										</div>
									);
								})}
							</div>
						</section>
					);
				})}
			</div>
		</ToolPageLayout>
	);
}
