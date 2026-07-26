import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditSnapshotCreateWithoutAuditRunInput } from './data-audit-snapshot-create-without-audit-run.input';
import { Type } from 'class-transformer';
import { DataAuditSnapshotCreateOrConnectWithoutAuditRunInput } from './data-audit-snapshot-create-or-connect-without-audit-run.input';
import { DataAuditSnapshotUpsertWithWhereUniqueWithoutAuditRunInput } from './data-audit-snapshot-upsert-with-where-unique-without-audit-run.input';
import { DataAuditSnapshotCreateManyAuditRunInputEnvelope } from './data-audit-snapshot-create-many-audit-run-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditSnapshotWhereUniqueInput } from './data-audit-snapshot-where-unique.input';
import { DataAuditSnapshotUpdateWithWhereUniqueWithoutAuditRunInput } from './data-audit-snapshot-update-with-where-unique-without-audit-run.input';
import { DataAuditSnapshotUpdateManyWithWhereWithoutAuditRunInput } from './data-audit-snapshot-update-many-with-where-without-audit-run.input';
import { DataAuditSnapshotScalarWhereInput } from './data-audit-snapshot-scalar-where.input';

@InputType()
export class DataAuditSnapshotUncheckedUpdateManyWithoutAuditRunNestedInput {

    @Field(() => [DataAuditSnapshotCreateWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSnapshotCreateWithoutAuditRunInput)
    create?: Array<DataAuditSnapshotCreateWithoutAuditRunInput>;

    @Field(() => [DataAuditSnapshotCreateOrConnectWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSnapshotCreateOrConnectWithoutAuditRunInput)
    connectOrCreate?: Array<DataAuditSnapshotCreateOrConnectWithoutAuditRunInput>;

    @Field(() => [DataAuditSnapshotUpsertWithWhereUniqueWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSnapshotUpsertWithWhereUniqueWithoutAuditRunInput)
    upsert?: Array<DataAuditSnapshotUpsertWithWhereUniqueWithoutAuditRunInput>;

    @Field(() => DataAuditSnapshotCreateManyAuditRunInputEnvelope, {nullable:true})
    @Type(() => DataAuditSnapshotCreateManyAuditRunInputEnvelope)
    createMany?: DataAuditSnapshotCreateManyAuditRunInputEnvelope;

    @Field(() => [DataAuditSnapshotWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditSnapshotWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditSnapshotWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditSnapshotWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditSnapshotUpdateWithWhereUniqueWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSnapshotUpdateWithWhereUniqueWithoutAuditRunInput)
    update?: Array<DataAuditSnapshotUpdateWithWhereUniqueWithoutAuditRunInput>;

    @Field(() => [DataAuditSnapshotUpdateManyWithWhereWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSnapshotUpdateManyWithWhereWithoutAuditRunInput)
    updateMany?: Array<DataAuditSnapshotUpdateManyWithWhereWithoutAuditRunInput>;

    @Field(() => [DataAuditSnapshotScalarWhereInput], {nullable:true})
    @Type(() => DataAuditSnapshotScalarWhereInput)
    deleteMany?: Array<DataAuditSnapshotScalarWhereInput>;
}
