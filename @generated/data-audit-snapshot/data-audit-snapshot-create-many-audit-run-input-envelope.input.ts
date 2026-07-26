import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditSnapshotCreateManyAuditRunInput } from './data-audit-snapshot-create-many-audit-run.input';
import { Type } from 'class-transformer';

@InputType()
export class DataAuditSnapshotCreateManyAuditRunInputEnvelope {

    @Field(() => [DataAuditSnapshotCreateManyAuditRunInput], {nullable:false})
    @Type(() => DataAuditSnapshotCreateManyAuditRunInput)
    data!: Array<DataAuditSnapshotCreateManyAuditRunInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
