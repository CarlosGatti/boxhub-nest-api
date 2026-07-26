import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditProfileCreateWithoutAuditRunInput } from './data-audit-profile-create-without-audit-run.input';
import { Type } from 'class-transformer';
import { DataAuditProfileCreateOrConnectWithoutAuditRunInput } from './data-audit-profile-create-or-connect-without-audit-run.input';
import { DataAuditProfileCreateManyAuditRunInputEnvelope } from './data-audit-profile-create-many-audit-run-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';

@InputType()
export class DataAuditProfileUncheckedCreateNestedManyWithoutAuditRunInput {

    @Field(() => [DataAuditProfileCreateWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditProfileCreateWithoutAuditRunInput)
    create?: Array<DataAuditProfileCreateWithoutAuditRunInput>;

    @Field(() => [DataAuditProfileCreateOrConnectWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditProfileCreateOrConnectWithoutAuditRunInput)
    connectOrCreate?: Array<DataAuditProfileCreateOrConnectWithoutAuditRunInput>;

    @Field(() => DataAuditProfileCreateManyAuditRunInputEnvelope, {nullable:true})
    @Type(() => DataAuditProfileCreateManyAuditRunInputEnvelope)
    createMany?: DataAuditProfileCreateManyAuditRunInputEnvelope;

    @Field(() => [DataAuditProfileWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditProfileWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>>;
}
