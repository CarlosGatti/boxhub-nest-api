import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditSnapshotScalarWhereInput } from './data-audit-snapshot-scalar-where.input';
import { Type } from 'class-transformer';
import { DataAuditSnapshotUpdateManyMutationInput } from './data-audit-snapshot-update-many-mutation.input';

@InputType()
export class DataAuditSnapshotUpdateManyWithWhereWithoutAuditRunInput {

    @Field(() => DataAuditSnapshotScalarWhereInput, {nullable:false})
    @Type(() => DataAuditSnapshotScalarWhereInput)
    where!: DataAuditSnapshotScalarWhereInput;

    @Field(() => DataAuditSnapshotUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditSnapshotUpdateManyMutationInput)
    data!: DataAuditSnapshotUpdateManyMutationInput;
}
