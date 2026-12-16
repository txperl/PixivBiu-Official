// The settings page's naming demo: the App's templates (internal/config/config.go baseDefaults) and
// the edit made to the single-page one, the author put in front as a folder of its own.
import { byId } from "../../../data/works";

const AUTHOR = "{{.UserName}}";
const FILE = "{{.IllustID}}_{{.Title | trunc 80}}{{.Ext}}";

export const FILE_TEMPLATE = { was: FILE, now: `${AUTHOR}/${FILE}`, author: AUTHOR, rest: FILE };
export const GROUP_TEMPLATE = "{{.IllustID}}_{{.Title | trunc 80}}/{{.Index | pad 2}}{{.Ext}}";

// The work the preview names: a single page, as the file name template is for.
export const NAMED = byId(124519107);
export const OUTPUT_DIR = "./downloads";
