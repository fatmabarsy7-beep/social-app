import { Model, QueryFilter } from "mongoose";

export abstract class AbstractRepository<T> {
  constructor(private readonly model: Model<T>) {}
  async create(data: T) { return this.model.create(data); }
  async update(filter: QueryFilter<T>, newData: Partial<T>) {
    return this.model.findOneAndUpdate(filter, newData, { returnDocument: 'after' });
  }
  async delete(filter: QueryFilter<T>) { return this.model.deleteOne(filter); }
}
