import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSnapshotWhereInput } from './data-audit-snapshot-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDataAuditSnapshotArgs {

    @Field(() => DataAuditSnapshotWhereInput, {nullable:true})
    @Type(() => DataAuditSnapshotWhereInput)
    where?: DataAuditSnapshotWhereInput;
}
