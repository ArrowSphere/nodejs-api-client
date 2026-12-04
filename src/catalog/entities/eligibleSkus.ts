import { AbstractEntity } from '../../abstractEntity';

export type EligibleSkusType = Array<string>;

export class EligibleSkus extends AbstractEntity<EligibleSkusType> {
  readonly #list: string[];

  constructor(input: EligibleSkusType) {
    super(input);

    this.#list = [...input];
  }

  get list(): string[] {
    return this.#list;
  }

  public toJSON(): EligibleSkusType {
    return [...this.list];
  }
}
