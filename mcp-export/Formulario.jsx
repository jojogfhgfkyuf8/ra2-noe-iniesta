type Component9Props = {
  className?: string;
  propiedad1?: "Boton Disponible";
};

function Component9({ className, propiedad1 = "Boton Disponible" }: Component9Props) {
  return (
    <div className={className || "bg-[#000630] border-3 border-[#3e2151] border-solid h-[92px] overflow-clip relative rounded-[25px] w-[340px]"} data-node-id="157:233">
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[47px] not-italic text-[48px] text-white top-[14px] whitespace-nowrap" data-node-id="157:234">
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

type Component17Props = {
  className?: string;
  propiedad1?: "Frame 23";
};

function Component17({ className, propiedad1 = "Frame 23" }: Component17Props) {
  return (
    <div className={className || "bg-[var(--color-boton,black)] border-3 border-[#213d51] border-solid h-[82px] overflow-clip relative rounded-[25px] w-[728px]"} data-node-id="168:40">
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[296px] not-italic text-[40px] text-[color:var(--color-texto-disimulo,rgba(255,255,255,0.5))] top-[14px] whitespace-nowrap" data-node-id="168:31">
        Correo
      </p>
    </div>
  );
}

type Component16Props = {
  className?: string;
  propiedad1?: "Frame 23";
};

function Component16({ className, propiedad1 = "Frame 23" }: Component16Props) {
  return (
    <div className={className || "bg-[var(--color-boton,black)] border-3 border-[#213d51] border-solid h-[82px] overflow-clip relative rounded-[25px] w-[728px]"} data-node-id="168:26">
      <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[285px] not-italic text-[40px] text-[color:var(--color-texto-disimulo,rgba(255,255,255,0.5))] top-[14px] whitespace-nowrap" data-node-id="168:20">
        Nombre
      </p>
    </div>
  );
}

export default function Forms() {
  return (
    <div className="bg-[var(--color-fondo,black)] relative size-full" data-node-id="156:132" data-name="Forms">
      <div className="absolute h-[150px] left-0 overflow-clip top-0 w-[1440px]" data-node-id="156:133" data-name="Frame Titulo">
        <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[481px] not-italic text-[96px] text-[color:var(--color-titulo,white)] text-shadow-[0px_3px_10px_rgba(255,255,255,0.25)] top-[17px] whitespace-nowrap" data-node-id="156:134">
          Formulario
        </p>
      </div>
      <div className="absolute h-[868px] left-0 overflow-clip top-[156px] w-[1440px]" data-node-id="156:195">
        <div className="absolute bg-black border-14 border-[#3d3d3d] border-solid h-[662px] left-[230px] overflow-clip rounded-[25px] shadow-[0px_0px_79.4px_35px_rgba(255,255,255,0.25)] top-[135px] w-[963px]" data-node-id="157:196">
          <div className="absolute h-[150px] left-[-12px] overflow-clip top-[-14px] w-[945px]" data-node-id="157:197">
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[114px] not-italic text-[64px] text-[color:var(--color-titulo,white)] top-[36px] whitespace-nowrap" data-node-id="157:198">
              Completa los recuadros
            </p>
          </div>
          <div className="absolute bg-black h-[512px] left-[-1px] overflow-clip top-[136px] w-[937px]" data-node-id="177:112">
            <div className="absolute bg-[var(--color-boton,black)] border-3 border-[#213d51] border-solid h-[108px] left-[281px] overflow-clip rounded-[25px] top-[351px] w-[376px]" data-node-id="177:113" data-name="Component 7">
              <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[calc(50%-70px)] not-italic text-[48px] text-white top-[22px] whitespace-nowrap" data-node-id="I177:113;157:215">
                Enviar
              </p>
            </div>
            <Component16 className="absolute bg-[var(--color-boton,black)] border-3 border-[#213d51] border-solid h-[82px] left-[105px] overflow-clip rounded-[25px] top-[59px] w-[728px]" />
            <Component17 className="absolute bg-[var(--color-boton,black)] border-3 border-[#213d51] border-solid h-[82px] left-[105px] overflow-clip rounded-[25px] top-[205px] w-[728px]" />
          </div>
        </div>
        <div className="absolute bg-black border-[#213d51] border-b-3 border-solid border-t-3 h-[92px] left-0 overflow-clip shadow-[0px_-1px_75px_175px_rgba(0,0,0,0.25)] top-0 w-[1440px]" data-node-id="177:82">
          <Component1 className="absolute bg-black block border-3 border-[#213d51] border-solid cursor-pointer h-[92px] left-0 overflow-clip rounded-[25px] top-[-3px] w-[340px]" />
          <Component8 className="absolute bg-black block border-3 border-[#213d51] border-solid cursor-pointer h-[92px] left-[550px] overflow-clip rounded-[25px] top-[-3px] w-[340px]" />
          <Component9 className="absolute bg-[#000630] border-3 border-[#3e2151] border-solid h-[92px] left-[1100px] overflow-clip rounded-[25px] top-[-3px] w-[340px]" />
        </div>
      </div>
    </div>
  );
}
