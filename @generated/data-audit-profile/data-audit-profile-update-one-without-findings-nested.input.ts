import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditProfileCreateWithoutFindingsInput } from './data-audit-profile-create-without-findings.input';
import { Type } from 'class-transformer';
import { DataAuditProfileCreateOrConnectWithoutFindingsInput } from './data-audit-profile-create-or-connect-without-findings.input';
import { DataAuditProfileUpsertWithoutFindingsInput } from './data-audit-profile-upsert-without-findings.input';
import { DataAuditProfileWhereInput } from './data-audit-profile-where.input';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';
import { DataAuditProfileUpdateToOneWithWhereWithoutFindingsInput } from './data-audit-profile-update-to-one-with-where-without-findings.input';

@InputType()
export class DataAuditProfileUpdateOneWithoutFindingsNestedInput {

    @Field(() => DataAuditProfileCreateWithoutFindingsInput, {nullable:true})
    @Type(() => DataAuditProfileCreateWithoutFindingsInput)
    create?: DataAuditProfileCreateWithoutFindingsInput;

    @Field(() => DataAuditProfileCreateOrConnectWithoutFindingsInput, {nullable:true})
    @Type(() => DataAuditProfileCreateOrConnectWithoutFindingsInput)
    connectOrCreate?: DataAuditProfileCreateOrConnectWithoutFindingsInput;

    @Field(() => DataAuditProfileUpsertWithoutFindingsInput, {nullable:true})
    @Type(() => DataAuditProfileUpsertWithoutFindingsInput)
    upsert?: DataAuditProfileUpsertWithoutFindingsInput;

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    @Type(() => DataAuditProfileWhereInput)
    disconnect?: DataAuditProfileWhereInput;

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    @Type(() => DataAuditProfileWhereInput)
    delete?: DataAuditProfileWhereInput;

    @Field(() => DataAuditProfileWhereUniqueInput, {nullable:true})
    @Type(() => DataAuditProfileWhereUniqueInput)
    connect?: Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>;

    @Field(() => DataAuditProfileUpdateToOneWithWhereWithoutFindingsInput, {nullable:true})
    @Type(() => DataAuditProfileUpdateToOneWithWhereWithoutFindingsInput)
    update?: DataAuditProfileUpdateToOneWithWhereWithoutFindingsInput;
}
