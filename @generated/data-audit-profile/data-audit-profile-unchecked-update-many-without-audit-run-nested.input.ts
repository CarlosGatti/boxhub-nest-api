import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditProfileCreateWithoutAuditRunInput } from './data-audit-profile-create-without-audit-run.input';
import { Type } from 'class-transformer';
import { DataAuditProfileCreateOrConnectWithoutAuditRunInput } from './data-audit-profile-create-or-connect-without-audit-run.input';
import { DataAuditProfileUpsertWithWhereUniqueWithoutAuditRunInput } from './data-audit-profile-upsert-with-where-unique-without-audit-run.input';
import { DataAuditProfileCreateManyAuditRunInputEnvelope } from './data-audit-profile-create-many-audit-run-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';
import { DataAuditProfileUpdateWithWhereUniqueWithoutAuditRunInput } from './data-audit-profile-update-with-where-unique-without-audit-run.input';
import { DataAuditProfileUpdateManyWithWhereWithoutAuditRunInput } from './data-audit-profile-update-many-with-where-without-audit-run.input';
import { DataAuditProfileScalarWhereInput } from './data-audit-profile-scalar-where.input';

@InputType()
export class DataAuditProfileUncheckedUpdateManyWithoutAuditRunNestedInput {

    @Field(() => [DataAuditProfileCreateWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditProfileCreateWithoutAuditRunInput)
    create?: Array<DataAuditProfileCreateWithoutAuditRunInput>;

    @Field(() => [DataAuditProfileCreateOrConnectWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditProfileCreateOrConnectWithoutAuditRunInput)
    connectOrCreate?: Array<DataAuditProfileCreateOrConnectWithoutAuditRunInput>;

    @Field(() => [DataAuditProfileUpsertWithWhereUniqueWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditProfileUpsertWithWhereUniqueWithoutAuditRunInput)
    upsert?: Array<DataAuditProfileUpsertWithWhereUniqueWithoutAuditRunInput>;

    @Field(() => DataAuditProfileCreateManyAuditRunInputEnvelope, {nullable:true})
    @Type(() => DataAuditProfileCreateManyAuditRunInputEnvelope)
    createMany?: DataAuditProfileCreateManyAuditRunInputEnvelope;

    @Field(() => [DataAuditProfileWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditProfileWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditProfileWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditProfileWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditProfileWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditProfileWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditProfileWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditProfileWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>>;

    @Field(() => [DataAuditProfileUpdateWithWhereUniqueWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditProfileUpdateWithWhereUniqueWithoutAuditRunInput)
    update?: Array<DataAuditProfileUpdateWithWhereUniqueWithoutAuditRunInput>;

    @Field(() => [DataAuditProfileUpdateManyWithWhereWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditProfileUpdateManyWithWhereWithoutAuditRunInput)
    updateMany?: Array<DataAuditProfileUpdateManyWithWhereWithoutAuditRunInput>;

    @Field(() => [DataAuditProfileScalarWhereInput], {nullable:true})
    @Type(() => DataAuditProfileScalarWhereInput)
    deleteMany?: Array<DataAuditProfileScalarWhereInput>;
}
