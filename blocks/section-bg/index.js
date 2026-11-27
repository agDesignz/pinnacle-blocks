import { registerBlockType } from "@wordpress/blocks";
import metadata from "./block.json";
import Edit from "./edit";
import save from "./save";
// import { registerVariations } from "./variations";
import { registerVariations } from "./variations";

registerBlockType(metadata.name, { edit: Edit, save });
registerVariations();
