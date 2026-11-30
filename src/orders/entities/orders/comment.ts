import { AbstractEntity } from '../../../abstractEntity';

export enum CommentOrderFields {
  COLUMN_CREATED_AT = 'createdAt',
  COLUMN_CREATED_BY = 'createdBy',
  COLUMN_CREATED_BY_FIRST_NAME = 'createdByFirstName',
  COLUMN_CREATED_BY_LAST_NAME = 'createdByLastName',
  COLUMN_VALUE = 'value',
}

export type CommentOrderType = {
  [CommentOrderFields.COLUMN_CREATED_AT]: string;
  [CommentOrderFields.COLUMN_CREATED_BY]: string;
  [CommentOrderFields.COLUMN_CREATED_BY_FIRST_NAME]?: string | null;
  [CommentOrderFields.COLUMN_CREATED_BY_LAST_NAME]?: string | null;
  [CommentOrderFields.COLUMN_VALUE]: string;
};

export class CommentOrder extends AbstractEntity<CommentOrderType> {
  readonly #createdAt: string;
  readonly #createdBy: string;
  readonly #createdByFirstName?: string | null;
  readonly #createdByLastName?: string | null;
  readonly #value: string;

  public constructor(getCommentDataInput: CommentOrderType) {
    super(getCommentDataInput);

    this.#createdAt = getCommentDataInput[CommentOrderFields.COLUMN_CREATED_AT];
    this.#createdBy = getCommentDataInput[CommentOrderFields.COLUMN_CREATED_BY];
    this.#createdByFirstName =
      getCommentDataInput[CommentOrderFields.COLUMN_CREATED_BY_FIRST_NAME];
    this.#createdByLastName =
      getCommentDataInput[CommentOrderFields.COLUMN_CREATED_BY_LAST_NAME];
    this.#value = getCommentDataInput[CommentOrderFields.COLUMN_VALUE];
  }

  get createdAt(): string {
    return this.#createdAt;
  }
  get createdBy(): string {
    return this.#createdBy;
  }
  get createdByFirstName(): string | null | undefined {
    return this.#createdByFirstName;
  }
  get createdByLastName(): string | null | undefined {
    return this.#createdByLastName;
  }
  get value(): string {
    return this.#value;
  }

  public toJSON(): CommentOrderType {
    return {
      [CommentOrderFields.COLUMN_CREATED_AT]: this.createdAt,
      [CommentOrderFields.COLUMN_CREATED_BY]: this.createdBy,
      ...(this.createdByFirstName !== undefined && {
        [CommentOrderFields.COLUMN_CREATED_BY_FIRST_NAME]: this
          .createdByFirstName,
      }),
      ...(this.createdByLastName !== undefined && {
        [CommentOrderFields.COLUMN_CREATED_BY_LAST_NAME]: this
          .createdByLastName,
      }),
      [CommentOrderFields.COLUMN_VALUE]: this.value,
    };
  }
}
