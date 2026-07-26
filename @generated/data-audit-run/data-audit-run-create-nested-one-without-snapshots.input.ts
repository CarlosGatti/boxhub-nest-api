import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunCreateWithoutSnapshotsInput } from './data-audit-run-create-without-snapshots.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateOrConnectWithoutSnapshotsInput } from './data-audit-run-create-or-connect-without-snapshots.input';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';

@InputType()
export class DataAuditRunCreateNestedOneWithoutSnapshotsInput {

    @Field(() => DataAuditRunCreateWithoutSnapshotsInput, {nullable:true})
    @Type(() => DataAuditRunCreateWithoutSnapshotsInput)
    create?: DataAuditRunCreateWithoutSnapshotsInput;

    @Field(() => DataAuditRunCreateOrConnectWithoutSnapshotsInput, {nullable:true})
    @Type(() => DataAuditRunCreateOrConnectWithoutSnapshotsInput)
    connectOrCreate?: DataAuditRunCreateOrConnectWithoutSnapshotsInput;

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:true})
    @Type(() => DataAuditRunWhereUniqueInput)
    connect?: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;
}
