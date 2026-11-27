type Component8Props = {
  className?: string;
  propiedad1?: "Boton Disponible";
};

function Component8({ className, propiedad1 = "Boton Disponible" }: Component8Props) {
  return (
    <div className={className || "bg-[#000630] border-3 border-[#3e2151] border-solid h-[92px] overflow-clip relative rounded-[25px] w-[340px]"} data-node-id="157:226">
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[79px] not-italic text-[48px] text-white top-[14px] whitespace-nowrap" data-node-id="157:227">
        Historia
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

type Component1Props = {
  className?: string;
  propiedad1?: "Boton";
};

function Component1({ className, propiedad1 = "Boton" }: Component1Props) {
  return (
    <div className={className || "bg-black border-3 border-[#213d51] border-solid h-[92px] overflow-clip relative rounded-[25px] w-[340px]"} data-node-id="87:100">
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[calc(50%-60px)] not-italic text-[48px] text-white top-[14px] whitespace-nowrap" data-node-id="87:95">
        Inicio
      </p>
    </div>
  );
}

export default function Historia() {
  return (
    <div className="bg-[var(--color-fondo,black)] relative size-full" data-node-id="114:17" data-name="Historia">
      <div className="absolute h-[150px] left-0 overflow-clip top-0 w-[1440px]" data-node-id="114:19" data-name="Frame Titulo">
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[545px] not-italic text-[96px] text-[color:var(--color-titulo,white)] text-shadow-[0px_3px_10px_rgba(255,255,255,0.25)] top-[17px] whitespace-nowrap" data-node-id="114:20">
          Historia
        </p>
      </div>
      <div className="absolute bg-white h-[784px] left-[1301px] rounded-tl-[25px] rounded-tr-[25px] top-[285px] w-[11px]" data-node-id="160:10" />
      <div className="absolute bg-[#878787] h-[63px] left-[1301px] rounded-br-[25px] rounded-tr-[25px] top-[292px] w-[28px]" data-node-id="160:11" />
      <div className="absolute bg-black border-[#213d51] border-b-3 border-solid border-t-3 h-[92px] left-0 overflow-clip shadow-[0px_-1px_75px_175px_rgba(0,0,0,0.25)] top-[155px] w-[1440px]" data-node-id="177:74">
        <Component1 className="absolute bg-black block border-3 border-[#213d51] border-solid cursor-pointer h-[92px] left-0 overflow-clip rounded-[25px] top-[-3px] w-[340px]" />
        <Component9 className="absolute bg-black block border-3 border-[#213d51] border-solid cursor-pointer h-[92px] left-[1100px] overflow-clip rounded-[25px] top-[-3px] w-[340px]" />
        <Component8 className="absolute bg-[#000630] border-3 border-[#3e2151] border-solid inset-[-3px_38.19%] overflow-clip rounded-[25px]" />
      </div>
    </div>
  );
}
