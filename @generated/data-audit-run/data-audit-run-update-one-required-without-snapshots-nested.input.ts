import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunCreateWithoutSnapshotsInput } from './data-audit-run-create-without-snapshots.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateOrConnectWithoutSnapshotsInput } from './data-audit-run-create-or-connect-without-snapshots.input';
import { DataAuditRunUpsertWithoutSnapshotsInput } from './data-audit-run-upsert-without-snapshots.input';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { DataAuditRunUpdateToOneWithWhereWithoutSnapshotsInput } from './data-audit-run-update-to-one-with-where-without-snapshots.input';

@InputType()
export class DataAuditRunUpdateOneRequiredWithoutSnapshotsNestedInput {

    @Field(() => DataAuditRunCreateWithoutSnapshotsInput, {nullable:true})
    @Type(() => DataAuditRunCreateWithoutSnapshotsInput)
    create?: DataAuditRunCreateWithoutSnapshotsInput;

    @Field(() => DataAuditRunCreateOrConnectWithoutSnapshotsInput, {nullable:true})
    @Type(() => DataAuditRunCreateOrConnectWithoutSnapshotsInput)
    connectOrCreate?: DataAuditRunCreateOrConnectWithoutSnapshotsInput;

    @Field(() => DataAuditRunUpsertWithoutSnapshotsInput, {nullable:true})
    @Type(() => DataAuditRunUpsertWithoutSnapshotsInput)
    upsert?: DataAuditRunUpsertWithoutSnapshotsInput;

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:true})
    @Type(() => DataAuditRunWhereUniqueInput)
    connect?: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunUpdateToOneWithWhereWithoutSnapshotsInput, {nullable:true})
    @Type(() => DataAuditRunUpdateToOneWithWhereWithoutSnapshotsInput)
    update?: DataAuditRunUpdateToOneWithWhereWithoutSnapshotsInput;
}
