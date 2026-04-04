import type { AppLocale } from './types';

export type TranslationKey =
  | 'tab_tasks'
  | 'tab_calendar'
  | 'tab_profile'
  | 'settings_title'
  | 'settings_dark'
  | 'settings_dark_hint'
  | 'settings_language'
  | 'settings_language_hint'
  | 'lang_en'
  | 'lang_fr'
  | 'lang_uk'
  | 'lang_es'
  | 'lang_de'
  | 'lang_pt'
  | 'todo_today'
  | 'todo_selected_day'
  | 'todo_reset_today'
  | 'todo_empty'
  | 'todo_placeholder'
  | 'todo_add'
  | 'todo_add_title'
  | 'todo_edit_title'
  | 'todo_task_placeholder'
  | 'todo_cancel'
  | 'todo_save'
  | 'calendar_today';

const en: Record<TranslationKey, string> = {
  tab_tasks: 'Tasks',
  tab_calendar: 'Calendar',
  tab_profile: 'Profile',
  settings_title: 'Settings',
  settings_dark: 'Dark theme',
  settings_dark_hint: 'Switch app appearance',
  settings_language: 'Language',
  settings_language_hint: 'App interface language',
  lang_en: 'English',
  lang_fr: 'Français',
  lang_uk: 'Українська',
  lang_es: 'Español',
  lang_de: 'Deutsch',
  lang_pt: 'Português',
  todo_today: 'Today',
  todo_selected_day: 'Selected day',
  todo_reset_today: 'Back to today',
  todo_empty: 'No tasks for this day. Tap + to add one.',
  todo_placeholder: 'New task…',
  todo_add: 'Add',
  todo_add_title: 'New task',
  todo_edit_title: 'Edit',
  todo_task_placeholder: 'Task text',
  todo_cancel: 'Cancel',
  todo_save: 'Save',
  calendar_today: 'Today',
};

const fr: Record<TranslationKey, string> = {
  ...en,
  tab_tasks: 'Tâches',
  tab_calendar: 'Calendrier',
  tab_profile: 'Profil',
  settings_title: 'Paramètres',
  settings_dark: 'Thème sombre',
  settings_dark_hint: "Changer l'apparence de l'application",
  settings_language: 'Langue',
  settings_language_hint: "Langue de l'interface",
  todo_today: "Aujourd'hui",
  todo_selected_day: 'Jour sélectionné',
  todo_reset_today: "Revenir à aujourd'hui",
  todo_empty: 'Aucune tâche pour ce jour. Appuyez sur + pour en ajouter une.',
  todo_placeholder: 'Nouvelle tâche…',
  todo_add: 'Ajouter',
  todo_add_title: 'Nouvelle tâche',
  todo_edit_title: 'Modifier',
  todo_task_placeholder: 'Texte de la tâche',
  todo_cancel: 'Annuler',
  todo_save: 'Enregistrer',
  calendar_today: "Aujourd'hui",
};

const uk: Record<TranslationKey, string> = {
  ...en,
  tab_tasks: 'Справи',
  tab_calendar: 'Календар',
  tab_profile: 'Профіль',
  settings_title: 'Налаштування',
  settings_dark: 'Темна тема',
  settings_dark_hint: 'Оформлення застосунку',
  settings_language: 'Мова',
  settings_language_hint: 'Мова інтерфейсу',
  todo_today: 'Сьогодні',
  todo_selected_day: 'Обраний день',
  todo_reset_today: 'Скинути на сьогодні',
  todo_empty: 'Немає завдань на цей день. Натисніть +, щоб додати.',
  todo_placeholder: 'Нове завдання…',
  todo_add: 'Додати',
  todo_add_title: 'Нове завдання',
  todo_edit_title: 'Редагувати',
  todo_task_placeholder: 'Текст завдання',
  todo_cancel: 'Скасувати',
  todo_save: 'Зберегти',
  calendar_today: 'Сьогодні',
};

const es: Record<TranslationKey, string> = {
  ...en,
  tab_tasks: 'Tareas',
  tab_calendar: 'Calendario',
  tab_profile: 'Perfil',
  settings_title: 'Ajustes',
  settings_dark: 'Tema oscuro',
  settings_dark_hint: 'Cambiar la apariencia de la app',
  settings_language: 'Idioma',
  settings_language_hint: 'Idioma de la interfaz',
  todo_today: 'Hoy',
  todo_selected_day: 'Día seleccionado',
  todo_reset_today: 'Volver a hoy',
  todo_empty: 'No hay tareas para este día. Pulsa + para añadir una.',
  todo_placeholder: 'Nueva tarea…',
  todo_add: 'Añadir',
  todo_add_title: 'Nueva tarea',
  todo_edit_title: 'Editar',
  todo_task_placeholder: 'Texto de la tarea',
  todo_cancel: 'Cancelar',
  todo_save: 'Guardar',
  calendar_today: 'Hoy',
};

const de: Record<TranslationKey, string> = {
  ...en,
  tab_tasks: 'Aufgaben',
  tab_calendar: 'Kalender',
  tab_profile: 'Profil',
  settings_title: 'Einstellungen',
  settings_dark: 'Dunkles Design',
  settings_dark_hint: 'Erscheinungsbild der App',
  settings_language: 'Sprache',
  settings_language_hint: 'Sprache der Oberfläche',
  todo_today: 'Heute',
  todo_selected_day: 'Ausgewählter Tag',
  todo_reset_today: 'Zu heute zurück',
  todo_empty: 'Keine Aufgaben für diesen Tag. Tippen Sie auf +, um eine hinzuzufügen.',
  todo_placeholder: 'Neue Aufgabe…',
  todo_add: 'Hinzufügen',
  todo_add_title: 'Neue Aufgabe',
  todo_edit_title: 'Bearbeiten',
  todo_task_placeholder: 'Aufgabentext',
  todo_cancel: 'Abbrechen',
  todo_save: 'Speichern',
  calendar_today: 'Heute',
};

const pt: Record<TranslationKey, string> = {
  ...en,
  tab_tasks: 'Tarefas',
  tab_calendar: 'Calendário',
  tab_profile: 'Perfil',
  settings_title: 'Configurações',
  settings_dark: 'Tema escuro',
  settings_dark_hint: 'Aparência do aplicativo',
  settings_language: 'Idioma',
  settings_language_hint: 'Idioma da interface',
  todo_today: 'Hoje',
  todo_selected_day: 'Dia selecionado',
  todo_reset_today: 'Voltar para hoje',
  todo_empty: 'Nenhuma tarefa neste dia. Toque em + para adicionar.',
  todo_placeholder: 'Nova tarefa…',
  todo_add: 'Adicionar',
  todo_add_title: 'Nova tarefa',
  todo_edit_title: 'Editar',
  todo_task_placeholder: 'Texto da tarefa',
  todo_cancel: 'Cancelar',
  todo_save: 'Salvar',
  calendar_today: 'Hoje',
};

export const translations: Record<AppLocale, Record<TranslationKey, string>> = {
  en,
  fr,
  uk,
  es,
  de,
  pt,
};

export function translate(locale: AppLocale, key: TranslationKey): string {
  return translations[locale][key] ?? translations.en[key];
}
