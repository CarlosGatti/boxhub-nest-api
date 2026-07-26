import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSnapshotUpdateManyMutationInput } from './data-audit-snapshot-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DataAuditSnapshotWhereInput } from './data-audit-snapshot-where.input';

@ArgsType()
export class UpdateManyDataAuditSnapshotArgs {

    @Field(() => DataAuditSnapshotUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditSnapshotUpdateManyMutationInput)
    data!: DataAuditSnapshotUpdateManyMutationInput;

    @Field(() => DataAuditSnapshotWhereInput, {nullable:true})
    @Type(() => DataAuditSnapshotWhereInput)
    where?: DataAuditSnapshotWhereInput;
}
