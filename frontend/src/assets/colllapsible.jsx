import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "frontend/src/components/ui/collapsible.jsx"

export default function Col (){
    return (
        <Collapsible>
            <CollapsibleTrigger>Can I use this in my project?</CollapsibleTrigger>
            <CollapsibleContent>
                Yes. Free to use for personal and commercial projects. No attribution
                required.
            </CollapsibleContent>
        </Collapsible>
    );
}

