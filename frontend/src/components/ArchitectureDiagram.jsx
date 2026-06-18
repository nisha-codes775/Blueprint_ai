import ReactFlow, {
  Background,
  Controls
} from "reactflow";

import "reactflow/dist/style.css";


function ArchitectureDiagram({ architecture }) {


  const nodes = [

    {
      id:"1",
      position:{x:300,y:0},
      data:{
        label:"🚀 Application"
      }
    },


    {
      id:"2",
      position:{x:100,y:150},
      data:{
        label:"🎨 Frontend\nReact Pages"
      }
    },


    {
      id:"3",
      position:{x:300,y:150},
      data:{
        label:"⚙️ Backend\nAPI Routes"
      }
    },


    {
      id:"4",
      position:{x:500,y:150},
      data:{
        label:"🗄 Database\nTables"
      }
    },


    {
      id:"5",
      position:{x:300,y:300},
      data:{
        label:"🔐 Auth\nRoles & Permissions"
      }
    }

  ];


  const edges=[

    {
      id:"e1-2",
      source:"1",
      target:"2"
    },

    {
      id:"e1-3",
      source:"1",
      target:"3"
    },

    {
      id:"e1-4",
      source:"1",
      target:"4"
    },

    {
      id:"e3-5",
      source:"3",
      target:"5"
    }

  ];


  return (

    <div
      style={{
        height:"500px",
        width:"100%"
      }}
    >

      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
      >

        <Background />

        <Controls />

      </ReactFlow>


    </div>

  );


}


export default ArchitectureDiagram;