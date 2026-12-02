import Component from "@glimmer/component";
import { action } from "@ember/object";
import { on } from "@ember/modifier";
import { tracked } from "@glimmer/tracking";

import HADITHS from "../data/hadiths";
import dIcon from "discourse/helpers/d-icon";
import { i18n } from "discourse-i18n";

export default class BlockRailHadith extends Component {
  @tracked isExpanded = false;

  hadith = HADITHS[Math.floor(Math.random() * HADITHS.length)];

  @action
  toggleExpanded() {
    this.isExpanded = !this.isExpanded;
  }

  <template>
    {{#if this.hadith}}
      <section class="block-rail-panel block-rail-hadith">
        <h4 class="block-rail-panel__title">
          {{dIcon "book-open-reader"}}
          <span>{{i18n (themePrefix "rail.hadith_title")}}</span>
        </h4>

        <div class="block-rail-hadith__body {{if this.isExpanded 'is-expanded' 'is-collapsed'}}">
          <p class="block-rail-hadith__arabic" lang="ar" dir="rtl">{{this.hadith.arabic}}</p>
          {{#if this.hadith.translation}}
            <p class="block-rail-hadith__translation" lang="fa" dir="rtl">{{this.hadith.translation}}</p>
          {{/if}}
        </div>

        <p class="block-rail-hadith__source" dir="rtl">{{this.hadith.source}}</p>

        <button
          type="button"
          class="block-rail-hadith__toggle"
          aria-expanded={{this.isExpanded}}
          {{on "click" this.toggleExpanded}}
        >
          {{#if this.isExpanded}}
            <span>{{i18n (themePrefix "rail.hadith_less")}}</span>
            {{dIcon "chevron-up"}}
          {{else}}
            <span>{{i18n (themePrefix "rail.hadith_more")}}</span>
            {{dIcon "chevron-down"}}
          {{/if}}
        </button>
      </section>
    {{/if}}
  </template>
}
