import logoColor from "../assets/logo-uide.png";
import logoBlanco from "../assets/logo-uide-blanco.png";

function Logo({ blanco, className }) {
    return (
        <img
            className={"block w-auto self-start " + className}
            src={blanco ? logoBlanco : logoColor}
            alt="UIDE Powered by Arizona State University"
        />
    );
}

export default Logo;
