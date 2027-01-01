import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'バックアップ',
  backupHint: 'すべてのカウンターと履歴を、手元に残せる1つのファイルに。',
  restore: '復元',
  restoreHint: '現在のデータをバックアップファイルに置き換えます。',
  restoreTitle: (counters, sessions) =>
    `カウンター${counters}件とセッション${sessions}件を復元しますか？`,
  restoreMessage: 'このスマートフォンの現在のデータはすべて置き換えられます。元のデータのコピーは端末に保存されます。',
  restoreConfirm: '置き換える',
  restoreBad: 'このファイルはClicktickのバックアップではないか、破損しています。何も変更されていません。',
  restoreDone: 'バックアップを復元しました。',
};

export default d;
