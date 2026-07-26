import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';
import { Type } from 'class-transformer';
import { DataAuditRunUpdateWithoutSnapshotsInput } from './data-audit-run-update-without-snapshots.input';

@InputType()
export class DataAuditRunUpdateToOneWithWhereWithoutSnapshotsInput {

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;

    @Field(() => DataAuditRunUpdateWithoutSnapshotsInput, {nullable:false})
    @Type(() => DataAuditRunUpdateWithoutSnapshotsInput)
    data!: DataAuditRunUpdateWithoutSnapshotsInput;
}
