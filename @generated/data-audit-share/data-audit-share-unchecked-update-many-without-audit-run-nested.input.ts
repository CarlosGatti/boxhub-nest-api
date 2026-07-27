import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditShareCreateWithoutAuditRunInput } from './data-audit-share-create-without-audit-run.input';
import { Type } from 'class-transformer';
import { DataAuditShareCreateOrConnectWithoutAuditRunInput } from './data-audit-share-create-or-connect-without-audit-run.input';
import { DataAuditShareUpsertWithWhereUniqueWithoutAuditRunInput } from './data-audit-share-upsert-with-where-unique-without-audit-run.input';
import { DataAuditShareCreateManyAuditRunInputEnvelope } from './data-audit-share-create-many-audit-run-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditShareWhereUniqueInput } from './data-audit-share-where-unique.input';
import { DataAuditShareUpdateWithWhereUniqueWithoutAuditRunInput } from './data-audit-share-update-with-where-unique-without-audit-run.input';
import { DataAuditShareUpdateManyWithWhereWithoutAuditRunInput } from './data-audit-share-update-many-with-where-without-audit-run.input';
import { DataAuditShareScalarWhereInput } from './data-audit-share-scalar-where.input';

@InputType()
export class DataAuditShareUncheckedUpdateManyWithoutAuditRunNestedInput {

    @Field(() => [DataAuditShareCreateWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditShareCreateWithoutAuditRunInput)
    create?: Array<DataAuditShareCreateWithoutAuditRunInput>;

    @Field(() => [DataAuditShareCreateOrConnectWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditShareCreateOrConnectWithoutAuditRunInput)
    connectOrCreate?: Array<DataAuditShareCreateOrConnectWithoutAuditRunInput>;

    @Field(() => [DataAuditShareUpsertWithWhereUniqueWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditShareUpsertWithWhereUniqueWithoutAuditRunInput)
    upsert?: Array<DataAuditShareUpsertWithWhereUniqueWithoutAuditRunInput>;

    @Field(() => DataAuditShareCreateManyAuditRunInputEnvelope, {nullable:true})
    @Type(() => DataAuditShareCreateManyAuditRunInputEnvelope)
    createMany?: DataAuditShareCreateManyAuditRunInputEnvelope;

    @Field(() => [DataAuditShareWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditShareWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DataAuditShareWhereUniqueInput, 'id' | 'token'>>;

    @Field(() => [DataAuditShareWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditShareWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DataAuditShareWhereUniqueInput, 'id' | 'token'>>;

    @Field(() => [DataAuditShareWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditShareWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DataAuditShareWhereUniqueInput, 'id' | 'token'>>;

    @Field(() => [DataAuditShareWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditShareWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditShareWhereUniqueInput, 'id' | 'token'>>;

    @Field(() => [DataAuditShareUpdateWithWhereUniqueWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditShareUpdateWithWhereUniqueWithoutAuditRunInput)
    update?: Array<DataAuditShareUpdateWithWhereUniqueWithoutAuditRunInput>;

    @Field(() => [DataAuditShareUpdateManyWithWhereWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditShareUpdateManyWithWhereWithoutAuditRunInput)
    updateMany?: Array<DataAuditShareUpdateManyWithWhereWithoutAuditRunInput>;

    @Field(() => [DataAuditShareScalarWhereInput], {nullable:true})
    @Type(() => DataAuditShareScalarWhereInput)
    deleteMany?: Array<DataAuditShareScalarWhereInput>;
}
