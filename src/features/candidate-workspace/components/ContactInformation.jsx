import PropTypes from "prop-types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { Mail, Phone, Contact } from "lucide-react";

export function ContactInformation({ email, phone }) {
  return (
    <Card className="border border-border bg-card">
      <CardHeader className="pb-2.5">
        <div className="flex items-center gap-2">
          <Contact className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Contact Information
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Email */}
          <div className="p-2.5 rounded-md bg-muted/40 border border-border/50 space-y-1">
            <div className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email Address</span>
            </div>
            {email ? (
              <a
                href={`mailto:${email}`}
                className="font-medium text-primary hover:underline block truncate"
              >
                {email}
              </a>
            ) : (
              <span className="text-muted-foreground/70 italic block">
                No email address provided
              </span>
            )}
          </div>

          {/* Phone */}
          <div className="p-2.5 rounded-md bg-muted/40 border border-border/50 space-y-1">
            <div className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Phone Number</span>
            </div>
            {phone ? (
              <a
                href={`tel:${phone}`}
                className="font-medium text-foreground hover:underline block truncate"
              >
                {phone}
              </a>
            ) : (
              <span className="text-muted-foreground/70 italic block">
                No phone number provided
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

ContactInformation.propTypes = {
  email: PropTypes.string,
  phone: PropTypes.string,
};

export default ContactInformation;
