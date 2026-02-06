import { Container } from "@/components/ui/Container";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/50 py-12">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start">
                        <Link href="/" className="text-2xl font-bold tracking-tighter uppercase italic mb-2">
                            Aero<span className="text-accent">.</span>
                        </Link>
                        <p className="text-sm text-muted-foreground text-center md:text-left">
                            Redefining automotive excellence for the modern era.
                        </p>
                    </div>

                    <div className="flex gap-8">
                        <Link href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">
                            Terms of Service
                        </Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">
                            Contact
                        </Link>
                    </div>

                    <div className="text-xs text-muted-foreground">
                        &copy; {new Date().getFullYear()} Aero Automotive. All rights reserved.
                    </div>
                </div>
            </Container>
        </footer>
    );
}
