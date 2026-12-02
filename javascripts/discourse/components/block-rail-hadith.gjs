import Component from "@glimmer/component";
import { action } from "@ember/object";
import { on } from "@ember/modifier";
import { tracked } from "@glimmer/tracking";
import { themePrefix } from "virtual:theme";
import getURL from "discourse/lib/get-url";
import dIcon from "discourse/ui-kit/helpers/d-icon";
import { i18n } from "discourse-i18n";
import HADITHS from "../data/hadiths";
import observeOverflow from "../lib/rail-hadith-overflow";
import { normalizeTopicUrl } from "../lib/rail-hadith-utils";

export default class BlockRailHadith extends Component {
  @tracked isExpanded = false;
  @tracked isOverflowing = false;

  hadith = HADITHS[Math.floor(Math.random() * HADITHS.length)];

  get topicHref() {
    const path = normalizeTopicUrl(this.hadith?.topicUrl);
    return path ? getURL(path) : null;
  }

  get showToggle() {
    return this.isOverflowing || this.isExpanded;
  }

  get showFooter() {
    return this.showToggle || Boolean(this.topicHref);
  }

  @action
  updateOverflow(value) {
    if (this.isOverflowing !== value) {
      this.isOverflowing = value;
    }
  }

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

        <div
          class="block-rail-hadith__body {{if this.isExpanded 'is-expanded' 'is-collapsed'}}"
          {{observeOverflow this.updateOverflow this.isExpanded}}
        >
          <p class="block-rail-hadith__arabic" lang="ar" dir="rtl" data-rail-hadith-text>{{this.hadith.arabic}}</p>
          {{#if this.hadith.translation}}
            <p class="block-rail-hadith__translation" lang="fa" dir="rtl" data-rail-hadith-text>{{this.hadith.translation}}</p>
          {{/if}}
        </div>

        {{#if this.hadith.source}}
          <p class="block-rail-hadith__source" dir="rtl">{{this.hadith.source}}</p>
        {{/if}}

        {{#if this.showFooter}}
          <div class="block-rail-hadith__footer">
            {{#if this.showToggle}}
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
            {{/if}}
            {{#if this.topicHref}}
              <a class="block-rail-hadith__topic" href={{this.topicHref}}>
                <span>{{i18n (themePrefix "rail.hadith_topic")}}</span>
                {{dIcon "arrow-right"}}
              </a>
            {{/if}}
          </div>
        {{/if}}
      </section>
    {{/if}}
  </template>
}
