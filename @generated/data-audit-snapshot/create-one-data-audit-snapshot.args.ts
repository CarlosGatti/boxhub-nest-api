import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSnapshotCreateInput } from './data-audit-snapshot-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDataAuditSnapshotArgs {

    @Field(() => DataAuditSnapshotCreateInput, {nullable:false})
    @Type(() => DataAuditSnapshotCreateInput)
    data!: DataAuditSnapshotCreateInput;
}
