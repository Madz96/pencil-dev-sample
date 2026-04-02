interface Rover {
  name: string;
  model: string;
  location: string;
  status: "Available" | "Reserved";
  rate: string;
}

const rovers: Rover[] = [
  {
    name: "Mars Explorer X1",
    model: "MX-100",
    location: "Olympus Mons Base",
    status: "Available",
    rate: "$2,400",
  },
  {
    name: "Dust Runner V2",
    model: "DR-200",
    location: "Valles Marineris Hub",
    status: "Available",
    rate: "$1,800",
  },
  {
    name: "Canyon Crawler Pro",
    model: "CC-350",
    location: "Gale Crater Station",
    status: "Reserved",
    rate: "$3,200",
  },
  {
    name: "Terra Hauler T5",
    model: "TH-500",
    location: "Jezero Delta Camp",
    status: "Available",
    rate: "$4,100",
  },
  {
    name: "Polar Scout S3",
    model: "PS-300",
    location: "Arcadia Planitia Depot",
    status: "Available",
    rate: "$2,900",
  },
];

function StatusBadge({ status }: { status: "Available" | "Reserved" }) {
  if (status === "Available") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success text-success-foreground">
        {status}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#33200080] text-[#FF8400]">
      {status}
    </span>
  );
}

export default function RoverTable() {
  return (
    <div className="flex flex-col bg-card rounded-2xl border border-border">
      {/* Table Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="material-symbols-sharp absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-muted-foreground">
              search
            </span>
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2.5 text-sm bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring w-[200px]"
            />
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <span className="material-symbols-sharp text-[18px]">add</span>
          Add Rover
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-t border-border">
              <th className="text-left text-xs font-medium text-muted-foreground px-3 py-3 w-[200px]">
                Rover Name
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground px-3 py-3 w-[120px]">
                Model
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground px-3 py-3">
                Location
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground px-3 py-3 w-[100px]">
                Status
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground px-3 py-3 w-[100px]">
                Rate/Day
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground px-3 py-3 w-[100px]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {rovers.map((rover) => (
              <tr
                key={rover.name}
                className="border-t border-border hover:bg-muted/30 transition-colors"
              >
                <td className="px-3 py-3 text-sm font-medium font-mono">
                  {rover.name}
                </td>
                <td className="px-3 py-3 text-sm text-foreground">
                  {rover.model}
                </td>
                <td className="px-3 py-3 text-sm text-foreground">
                  {rover.location}
                </td>
                <td className="px-3 py-3">
                  <StatusBadge status={rover.status} />
                </td>
                <td className="px-3 py-3 text-sm text-foreground">
                  {rover.rate}
                </td>
                <td className="px-3 py-3">
                  {rover.status === "Available" ? (
                    <button className="px-4 py-1.5 text-xs font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                      Rent
                    </button>
                  ) : (
                    <button className="px-4 py-1.5 text-xs font-medium bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors">
                      View
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-border">
        <span className="text-sm text-muted-foreground">
          Showing 5 of 32 available rovers
        </span>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Previous</span>
          <button className="w-8 h-8 flex items-center justify-center text-sm rounded-lg border border-border text-foreground hover:bg-muted transition-colors">
            1
          </button>
          <span className="text-sm text-muted-foreground">Next</span>
        </div>
      </div>
    </div>
  );
}
