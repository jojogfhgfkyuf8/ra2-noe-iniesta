const assetPathPrefix = "https://www.figma.com/api/mcp/asset/2193a48f-37d2-41ba-9249-46b0942a11dc";
const imgFrameImagen = `${assetPathPrefix}/aa22e.png`;

type Component1Props = {
  className?: string;
  propiedad1?: "Boton Disponible";
};

function Component1({ className, propiedad1 = "Boton Disponible" }: Component1Props) {
  return (
    <div className={className || "bg-[#000630] border-3 border-[#3e2151] border-solid h-[92px] overflow-clip relative rounded-[25px] w-[340px]"} data-node-id="87:101">
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[107px] not-italic text-[48px] text-white top-[14px] whitespace-nowrap" data-node-id="87:98">
        Inicio
      </p>
    </div>
  );
}

type Component9Props = {
  className?: string;
  propiedad1?: "Boton";
};

function Component9({ className, propiedad1 = "Boton" }: Component9Props) {
  return (
    <div className={className || "bg-black border-3 border-[#213d51] border-solid h-[92px] overflow-clip relative rounded-[25px] w-[340px]"} data-node-id="157:231">
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[calc(50%-120px)] not-italic text-[48px] text-white top-[14px] whitespace-nowrap" data-node-id="157:232">
        Formulario
      </p>
    </div>
  );
}

type Component8Props = {
  className?: string;
  propiedad1?: "Boton";
};

function Component8({ className, propiedad1 = "Boton" }: Component8Props) {
  return (
    <div className={className || "bg-black border-3 border-[#213d51] border-solid h-[92px] overflow-clip relative rounded-[25px] w-[340px]"} data-node-id="157:224">
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[calc(50%-88px)] not-italic text-[48px] text-white top-[14px] whitespace-nowrap" data-node-id="157:225">
        Historia
      </p>
    </div>
  );
}

export default function Inicio() {
  return (
    <div className="bg-[var(--color-fondo,black)] relative size-full" data-node-id="78:14" data-name="Inicio">
      <div className="absolute h-[874px] left-0 overflow-clip top-[150px] w-[1440px]" data-node-id="78:15" data-name="Frame Imagen">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-bottom size-full" src={imgFrameImagen} />
          <div className="absolute bg-gradient-to-b from-[1.399%] from-black inset-0 to-[rgba(0,0,0,0.2)]" />
        </div>
        <div className="absolute bg-black border-[#213d51] border-b-3 border-solid border-t-3 h-[92px] left-0 overflow-clip shadow-[0px_-1px_75px_175px_rgba(0,0,0,0.25)] top-0 w-[1440px]" data-node-id="177:66">
          <Component8 className="absolute bg-black block border-3 border-[#213d51] border-solid cursor-pointer h-[92px] left-[550px] overflow-clip rounded-[25px] top-[-3px] w-[340px]" />
          <Component9 className="absolute bg-black block border-3 border-[#213d51] border-solid cursor-pointer h-[92px] left-[1100px] overflow-clip rounded-[25px] top-[-3px] w-[340px]" />
          <Component1 className="absolute bg-[#000630] border-3 border-[#3e2151] border-solid h-[92px] left-0 overflow-clip rounded-[25px] top-[-3px] w-[340px]" />
        </div>
      </div>
      <div className="absolute h-[150px] left-0 overflow-clip top-0 w-[1440px]" data-node-id="79:18" data-name="Frame Titulo">
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[466px] not-italic text-[96px] text-[color:var(--color-titulo,white)] text-shadow-[0px_3px_10px_rgba(255,255,255,0.25)] top-[17px] whitespace-nowrap" data-node-id="79:19">
          SpaceRace
        </p>
      </div>
    </div>
  );
}
