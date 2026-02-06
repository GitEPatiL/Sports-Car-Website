import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
    title?: string;
    subtitle?: string;
    fullWidth?: boolean;
}

const Section = forwardRef<HTMLElement, SectionProps>(
    ({ className, title, subtitle, children, fullWidth = false, ...props }, ref) => {
        return (
            <section
                ref={ref}
                className={cn("py-20 md:py-32 relative overflow-hidden", className)}
                {...props}
            >
                <Container className={cn(fullWidth && "max-w-none px-0")}>
                    {(title || subtitle) && (
                        <div className="mb-12 md:mb-16 text-center max-w-3xl mx-auto px-4">
                            {title && (
                                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
                                    {title}
                                </h2>
                            )}
                            {subtitle && (
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    )}
                    {children}
                </Container>
            </section>
        );
    }
);
Section.displayName = "Section";

export { Section };
