import { AppSettings, ThemeName } from "../types";
import { themes } from "../theme/ThemeProvider";
import { escapeHtml } from "./ItemRow";

export function settingsPanelMarkup(
  settings: AppSettings,
  open: boolean,
  activeListTitle: string,
  canEdit: boolean,
  lastList: boolean,
): string {
  return `
    <aside class="settings-panel ${open ? "is-open" : ""}" id="settings-panel" aria-hidden="${open ? "false" : "true"}">
      <div class="settings-sheet">
        <div class="settings-head">
          <strong>Settings</strong>
          <button id="settings-close" type="button" aria-label="Close settings">×</button>
        </div>
        <label>
          Server
          <input id="settings-server" type="url" value="${escapeHtml(settings.serverUrl)}" placeholder="https://apothictech.se" />
        </label>
        <label>
          LAN fallback
          <input id="settings-lan-server" type="text" inputmode="url" value="${escapeHtml(settings.lanServerUrl)}" placeholder="LAN-IP" />
        </label>
        <label>
          Theme
          <select id="settings-theme">
            ${themes.map((theme) => themeOption(theme.id, theme.label, settings.theme)).join("")}
          </select>
        </label>
        <label class="settings-range">
          <span>
            Text size
            <strong id="settings-font-scale-label">${Math.round(settings.eutherlistFontScale * 100)}%</strong>
          </span>
          <input id="settings-font-scale" type="range" min="72" max="120" step="2" value="${Math.round(settings.eutherlistFontScale * 100)}" />
        </label>
        <div class="settings-user">
          <span>Signed in as</span>
          <strong>${escapeHtml(settings.username || "No one")}</strong>
        </div>
        <button id="settings-save" class="wide-button" type="button">Save settings</button>
        <button id="settings-logout" class="wide-button subtle" type="button">Log out on this phone</button>
        <div class="settings-danger-zone">
          <strong>Lista</strong>
          <button id="settings-delete-list" class="wide-button danger" type="button" ${canEdit ? "" : "disabled"}>Ta bort lista</button>
        </div>
      </div>
    </aside>
    <dialog class="confirm-dialog" id="delete-list-dialog" aria-labelledby="delete-list-dialog-title">
      <form method="dialog">
        <strong id="delete-list-dialog-title">Ta bort lista?</strong>
        <p>Listan ”${escapeHtml(activeListTitle)}” och alla varor i den tas bort för alla som delar listan.</p>
        ${lastList ? "<p>Det här är sista listan. En tom lista med namnet Hemmet skapas i stället.</p>" : ""}
        <div class="confirm-dialog-actions">
          <button class="wide-button subtle" value="cancel" type="submit" autofocus>Avbryt</button>
          <button id="delete-list-confirm" class="wide-button danger" value="confirm" type="button">Ta bort</button>
        </div>
      </form>
    </dialog>
  `;
}

function themeOption(id: ThemeName, label: string, selected: ThemeName): string {
  return `<option value="${id}" ${id === selected ? "selected" : ""}>${label}</option>`;
}
