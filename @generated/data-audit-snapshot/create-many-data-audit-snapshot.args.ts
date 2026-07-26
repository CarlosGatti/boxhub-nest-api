import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSnapshotCreateManyInput } from './data-audit-snapshot-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDataAuditSnapshotArgs {

    @Field(() => [DataAuditSnapshotCreateManyInput], {nullable:false})
    @Type(() => DataAuditSnapshotCreateManyInput)
    data!: Array<DataAuditSnapshotCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
