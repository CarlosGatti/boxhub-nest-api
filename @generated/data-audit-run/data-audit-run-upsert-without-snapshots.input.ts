import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunUpdateWithoutSnapshotsInput } from './data-audit-run-update-without-snapshots.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateWithoutSnapshotsInput } from './data-audit-run-create-without-snapshots.input';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';

@InputType()
export class DataAuditRunUpsertWithoutSnapshotsInput {

    @Field(() => DataAuditRunUpdateWithoutSnapshotsInput, {nullable:false})
    @Type(() => DataAuditRunUpdateWithoutSnapshotsInput)
    update!: DataAuditRunUpdateWithoutSnapshotsInput;

    @Field(() => DataAuditRunCreateWithoutSnapshotsInput, {nullable:false})
    @Type(() => DataAuditRunCreateWithoutSnapshotsInput)
    create!: DataAuditRunCreateWithoutSnapshotsInput;

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;
}
