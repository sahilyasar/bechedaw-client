import { Card } from "@/components/ui/card";
import { Box, Text, Action, Photo, LabeledField } from "@/components/market";

export function ListingForm({ editing = false }) {
  return (
    <Box as={Card} y={86} width={1120} height={690} background="#ffffff" radius={12} border="#dfe7de">
      <LabeledField
        id="field-1"
        x={25}
        y={25}
        width={1072}
        label="Listing title"
        placeholder={editing ? "MacBook Air M1" : "Enter a product title"}
        dark={editing}
      />
      <LabeledField
        id="field-2"
        x={25}
        y={113}
        width={1072}
        label="Description"
        placeholder={
          editing ? "8GB RAM, 256GB SSD. Good condition, charger included." : "Describe the item and any signs of use."
        }
        multilineHeight={110}
      />
      <Box x={25} y={265} width={1072} height={72}>
        <LabeledField
          id="field-3"
          y={0}
          width={528}
          label="Category"
          placeholder={editing ? "Electronics ▾" : "Select category ▾"}
          dark={editing}
        />
        <LabeledField
          id="field-4"
          x={544}
          y={0}
          width={528}
          label="Condition"
          placeholder={editing ? "Used ▾" : "Select condition ▾"}
          dark={editing}
        />
      </Box>
      <Box x={25} y={353} width={1072} height={72}>
        <LabeledField
          id="field-5"
          y={0}
          width={528}
          label="Price (BDT)"
          placeholder={editing ? "56000" : "Enter a price"}
          dark={editing}
        />
        <LabeledField
          id="field-6"
          x={544}
          y={0}
          width={528}
          label="Location"
          placeholder={editing ? "Dhanmondi, Dhaka" : "Enter a location"}
          dark={editing}
        />
      </Box>
      <Box x={25} y={441} width={1072} height={128} background="#f6f8f4" radius={9} border="#dfe7de">
        {editing && (
          <Box x={17} y={16} width={128} height={96} radius={8} clip>
            <Box x={-128} y={-16.41} width={384} height={257.62} clip>
              <Photo src="/products.png" alt="Product image · MacBook Air M1" />
            </Box>
          </Box>
        )}
        <Box x={editing ? 163 : 17} y={11} width={650} height={106}>
          <Text size={18} line={26} weight={700} color="#182923">
            Product photos
          </Text>
          <Text y={34} size={14} line={20} color="#66786d">
            Upload clear images showing the actual item and condition.
          </Text>
          <Action y={62} width={180} height={44} background="#dfe7de" color="#14533f">
            {editing ? "Replace images" : "Upload images"}
          </Action>
        </Box>
      </Box>
      <Text x={25} y={585} size={14} line={20} color="#66786d">
        Listings are reviewed by the admin before appearing in the marketplace.
      </Text>
      <Box x={25} y={621} width={1072} height={44}>
        <Action width={216} height={44} background="#14533f" color="#ffffff" href="/dashboard/seller/listings">
          {editing ? "Save changes" : "Submit for approval"}
        </Action>
        <Action x={228} width={140} height={44} background="#dfe7de" color="#14533f" href="/dashboard/seller/listings">
          Cancel
        </Action>
        {editing && (
          <Action
            x={380}
            width={170}
            height={44}
            background="#b73839"
            color="#ffffff"
            href="/dashboard/seller/listings/delete"
          >
            Delete listing
          </Action>
        )}
      </Box>
    </Box>
  );
}
