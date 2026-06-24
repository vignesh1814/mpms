"use client";
import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import PageHeader from "@/components/PageHeader";
import { supabase } from "@/lib/supabase";

export default function TeamsPage() {
const [students, setStudents] = useState<any[]>([]);
const [teams, setTeams] = useState<any[][]>([]);
const [highestAvg, setHighestAvg] = useState(0);
const [lowestAvg, setLowestAvg] = useState(0);
const [fairnessScore, setFairnessScore] = useState(0);
const [isPublished, setIsPublished] = useState(false);
const [manualTeams, setManualTeams] = useState<any[]>([]);
const [newMemberData, setNewMemberData] =
  useState<any>({});

  useEffect(() => {
  loadPublishedTeams();
}, []);

  const loadPublishedTeams = async () => {
  const { data, error } =
    await supabase
      .from("team_members")
      .select("*")
      .order("team_id");

  if (error) {
    console.error(error);
    return;
  }

  if (!data || data.length === 0) {
    return;
  }

  const groupedTeams: any = {};

  data.forEach((member: any) => {
    if (!groupedTeams[member.team_id]) {
      groupedTeams[member.team_id] = [];
    }

    groupedTeams[member.team_id].push({
      "Roll Number":
        member.roll_number,
      "Student Name":
        member.student_name,
      CGPA: member.cgpa,
      Branch: member.branch,
    });
  });

  const formattedTeams =
    Object.values(groupedTeams);

  setTeams(formattedTeams as any);
  const averages = formattedTeams.map(
  (team: any) => {
    const total = team.reduce(
      (sum: number, student: any) =>
        sum + Number(student.CGPA),
      0
    );

    return total / team.length;
  }
);

const maxAvg = Math.max(...averages);
const minAvg = Math.min(...averages);

setHighestAvg(maxAvg);
setLowestAvg(minAvg);

setFairnessScore(
  (1 - (maxAvg - minAvg) / maxAvg) * 100
);
setStudents(data);
};

const handleFileUpload = (
e: React.ChangeEvent<HTMLInputElement>
) => {
const file = e.target.files?.[0];

if (!file) return;

const reader = new FileReader();

reader.onload = (event) => {
  const data = event.target?.result;

  const workbook = XLSX.read(data, {
    type: "binary",
  });

  const worksheet =
    workbook.Sheets[workbook.SheetNames[0]];

  const jsonData =
    XLSX.utils.sheet_to_json(worksheet);

  setStudents(jsonData as any[]);
  setTeams([]);
  setHighestAvg(0);
  setLowestAvg(0);
  setFairnessScore(0);
};

reader.readAsBinaryString(file);

};

const generateTeams = () => {
const sortedStudents = [...students].sort(
(a: any, b: any) =>
Number(b.CGPA) - Number(a.CGPA)
);

const numTeams = Math.floor(
  sortedStudents.length / 4
);

const tempTeams: any[][] = Array.from(
  { length: numTeams },
  () => []
);

let teamIndex = 0;
let direction = 1;

sortedStudents.forEach((student) => {
  tempTeams[teamIndex].push(student);

  if (direction === 1) {
    if (teamIndex === numTeams - 1) {
      direction = -1;
    } else {
      teamIndex++;
    }
  } else {
    if (teamIndex === 0) {
      direction = 1;
    } else {
      teamIndex--;
    }
  }
});

const averages = tempTeams.map((team) => {
  const total = team.reduce(
    (sum, student) =>
      sum + Number(student.CGPA),
    0
  );

  return total / team.length;
});

const maxAvg = Math.max(...averages);
const minAvg = Math.min(...averages);

setHighestAvg(maxAvg);
setLowestAvg(minAvg);

setFairnessScore(
  (1 - (maxAvg - minAvg) / maxAvg) * 100
);

setTeams(tempTeams);


};

const downloadTeams = () => {
const rows: any[] = [];


teams.forEach((team, teamIndex) => {
  team.forEach((student: any) => {
    rows.push({
      Team: teamIndex + 1,
      RollNumber: student["Roll Number"],
      StudentName:
        student["Student Name"],
      CGPA: student.CGPA,
      Branch: student.Branch,
    });
  });
});

const worksheet =
  XLSX.utils.json_to_sheet(rows);

const workbook =
  XLSX.utils.book_new();

XLSX.utils.book_append_sheet(
  workbook,
  worksheet,
  "Teams"
);

const excelBuffer = XLSX.write(
  workbook,
  {
    bookType: "xlsx",
    type: "array",
  }
);

const blob = new Blob([excelBuffer], {
  type:
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
});

saveAs(blob, "Generated_Teams.xlsx");


};

const deleteManualTeam = (index: number) => {
  const updatedTeams = [...manualTeams];

  updatedTeams.splice(index, 1);

  setManualTeams(updatedTeams);
};

const deleteMember = (
  teamIndex: number,
  memberIndex: number
) => {
  const updatedTeams = [...manualTeams];

  updatedTeams[teamIndex].members.splice(
    memberIndex,
    1
  );

  setManualTeams(updatedTeams);
};



const publishTeams = async () => {
  try {
    for (
      let teamIndex = 0;
      teamIndex < teams.length;
      teamIndex++
    ) {
      const teamId = `T${String(
        teamIndex + 1
      ).padStart(3, "0")}`;

      // Check if team already exists
      const {
        data: existingTeam,
      } = await supabase
        .from("teams")
        .select("*")
        .eq("team_id", teamId)
        .maybeSingle();

      if (existingTeam) {
        continue;
      }

      // Insert Team
      await supabase
        .from("teams")
        .insert([
          {
            team_id: teamId,
            department: "AIML",
            section: "C",
          },
        ]);

      const members =
        teams[teamIndex].map(
          (
            student: any,
            index: number
          ) => ({
            team_id: teamId,

            roll_number:
              student[
                "Roll Number"
              ],

            student_name:
              student[
                "Student Name"
              ],

            student_email:
              `${student[
                "Roll Number"
              ]}`
                .toLowerCase() +
              "@vnrvjiet.in",

            cgpa:
              student.CGPA,

            branch:
              student.Branch,

            is_leader:
              index === 0,
          })
        );

      await supabase
        .from("team_members")
        .insert(members);
    }

    for (
  let teamIndex = 0;
  teamIndex < manualTeams.length;
  teamIndex++
) {
  const team =
    manualTeams[teamIndex];

  const teamId =
    team.teamId;

  const {
    data: existingTeam,
  } = await supabase
    .from("teams")
    .select("*")
    .eq("team_id", teamId)
    .maybeSingle();

  if (existingTeam) {
    continue;
  }

  await supabase
    .from("teams")
    .insert([
      {
        team_id: teamId,
        department: "AIML",
        section: "C",
      },
    ]);

  const members =
    team.members.map(
      (
        member: any,
        index: number
      ) => ({
        team_id: teamId,

        roll_number:
          member.rollNo,

        student_name:
          member.name,

        student_email:
          `${member.rollNo}`
            .toLowerCase() +
          "@vnrvjiet.in",

        cgpa:
          member.cgpa,

        branch:
          member.branch,

        is_leader:
          index === 0,
      })
    );

  await supabase
    .from("team_members")
    .insert(members);
}

    setIsPublished(true);

    alert(
      "Teams Published Successfully!"
    );
  } catch (error) {
    console.error(error);

    alert(
      "Failed to publish teams"
    );
  }
};

const addMemberToManualTeam = (
  teamIndex: number
) => {
  const updatedTeams = [...manualTeams];

  if (
    !updatedTeams[teamIndex].members
  ) {
    updatedTeams[teamIndex].members = [];
  }

  updatedTeams[teamIndex].members.push({
    rollNo:
      newMemberData[teamIndex]?.rollNo || "",
    name:
      newMemberData[teamIndex]?.name || "",
    cgpa:
      newMemberData[teamIndex]?.cgpa || "",
    branch:
      newMemberData[teamIndex]?.branch || "",
    section:
      newMemberData[teamIndex]?.section || "",
  });

  setManualTeams(updatedTeams);

  setNewMemberData({
    ...newMemberData,
    [teamIndex]: {
      rollNo: "",
      name: "",
      cgpa: "",
      branch: "",
      section: "",
    },
  });
};

return (
<>

  <div>
<PageHeader
  title="Team Formation"
  subtitle="Generate balanced project teams and manage exceptional teams."
/>


  <div
  style={{
    display: "flex",
    gap: "10px",
    marginBottom: "25px",
    flexWrap: "wrap",
  }}
>
  <input
    type="file"
    accept=".xlsx,.xls"
    onChange={handleFileUpload}
  />

  {students.length > 0 && (
    <button
      onClick={generateTeams}
      style={{
        background: "#0891b2",
        color: "white",
        border: "none",
        padding: "10px 15px",
        borderRadius: "8px",
      }}
    >
      Generate Teams
    </button>
  )}

  {teams.length > 0 && (
    <>
      <button
        onClick={downloadTeams}
        style={{
          background: "#16a34a",
          color: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "8px",
        }}
      >
        Download Teams
      </button>

      <button
        onClick={() => {
          const newTeam = {
  teamId: `T${String(
    teams.length +
    manualTeams.length +
    1
  ).padStart(3, "0")}`,
  members: [],
};

          setManualTeams([
            ...manualTeams,
            newTeam,
          ]);
        }}
        style={{
          background: "#f59e0b",
          color: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "8px",
        }}
      >
        Add New Team
      </button>

      

      <button
        onClick={publishTeams}
        style={{
          background: "#9333ea",
          color: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "8px",
        }}
      >
        Publish Teams
      </button>
      
    </>
  )}
</div>

  {teams.length > 0 && (
    <>
      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <div>Students: {students.length}</div>
        <div>Teams: {teams.length}</div>
        <div>
          Highest Avg: {highestAvg.toFixed(2)}
        </div>
        <div>
          Lowest Avg: {lowestAvg.toFixed(2)}
        </div>
        <div>
          Fairness:{" "}
          {fairnessScore.toFixed(2)}%
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "20px",
        }}
      >
        {teams.map((team, index) => {
          const avg =
            team.reduce(
              (sum, s) =>
                sum + Number(s.CGPA),
              0
            ) / team.length;

          return (
            <div
              key={index}
              style={{
                background: "#1e293b",
                padding: "20px",
                borderRadius: "12px",
              }}
            >
              <h2
                style={{
                  color: "#22d3ee",
                }}
              >
                Team {index + 1}
              </h2>

              <p>
                Members: {team.length}
              </p>

              <p>
                Average CGPA:
                {avg.toFixed(2)}
              </p>

              <hr />

              {team.map(
                (
                  student: any,
                  i: number
                ) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      marginTop: "10px",
                    }}
                  >
                    <span>
                      {
                        student[
                          "Student Name"
                        ]
                      }
                    </span>

                    <span>
                      {student.CGPA}
                    </span>
                  </div>
                )
              )}
            </div>
          );
        })}
      </div>
<h2
  style={{
    marginTop: "40px",
    marginBottom: "20px",
  }}
>
  Manual Teams
</h2>

{manualTeams.map((team, index) => (
  <div
    key={index}
    style={{
      background: "#7c2d12",
      padding: "20px",
      borderRadius: "12px",
      marginBottom: "20px",
    }}
  >
    <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <h3>{team.teamId}</h3>

  <button
    onClick={() =>
      deleteManualTeam(index)
    }
    style={{
      background: "#dc2626",
      color: "white",
      border: "none",
      padding: "6px 10px",
      borderRadius: "6px",
      cursor: "pointer",
    }}
  >
    Delete Team
  </button>
</div>

<p>
  HOD Approved Exception Team
</p>

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(150px,1fr))",
        gap: "10px",
        marginTop: "15px",
      }}
    >
      <input
        placeholder="Roll No"
        value={
          newMemberData[index]
            ?.rollNo || ""
        }
        onChange={(e) =>
          setNewMemberData({
            ...newMemberData,
            [index]: {
              ...newMemberData[index],
              rollNo: e.target.value,
            },
          })
        }
      />

      <input
        placeholder="Name"
        value={
          newMemberData[index]
            ?.name || ""
        }
        onChange={(e) =>
          setNewMemberData({
            ...newMemberData,
            [index]: {
              ...newMemberData[index],
              name: e.target.value,
            },
          })
        }
      />

      <input
        placeholder="CGPA"
        value={
          newMemberData[index]
            ?.cgpa || ""
        }
        onChange={(e) =>
          setNewMemberData({
            ...newMemberData,
            [index]: {
              ...newMemberData[index],
              cgpa: e.target.value,
            },
          })
        }
      />

      <input
        placeholder="Branch"
        value={
          newMemberData[index]
            ?.branch || ""
        }
        onChange={(e) =>
          setNewMemberData({
            ...newMemberData,
            [index]: {
              ...newMemberData[index],
              branch: e.target.value,
            },
          })
        }
      />

      <input
        placeholder="Section"
        value={
          newMemberData[index]
            ?.section || ""
        }
        onChange={(e) =>
          setNewMemberData({
            ...newMemberData,
            [index]: {
              ...newMemberData[index],
              section: e.target.value,
            },
          })
        }
      />
    </div>

    <button
      onClick={() =>
        addMemberToManualTeam(index)
      }
      style={{
        marginTop: "15px",
        background: "#16a34a",
        color: "white",
        border: "none",
        padding: "8px 12px",
        borderRadius: "8px",
      }}
    >
      Add Member
    </button>

    <div
      style={{
        marginTop: "20px",
      }}
    >
      {team.members?.map(
        (member: any, i: number) => (
          <div
            key={i}
            style={{
              background: "#9a3412",
              padding: "10px",
              marginTop: "10px",
              borderRadius: "8px",
            }}
          >
            <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <div>
    <strong>
      {member.name}
    </strong>

    <br />

    {member.rollNo} | CGPA:
    {member.cgpa}
  </div>

  <button
    onClick={() =>
      deleteMember(index, i)
    }
    style={{
      background: "#dc2626",
      color: "white",
      border: "none",
      padding: "5px 10px",
      borderRadius: "6px",
      cursor: "pointer",
    }}
  >
    Delete
  </button>
</div>
          </div>
        )
      )}
    </div>
  </div>
))}
    </>
  )}
</div>
</>
);
}
