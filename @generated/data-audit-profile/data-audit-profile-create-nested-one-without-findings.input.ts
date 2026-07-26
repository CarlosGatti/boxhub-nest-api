import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditProfileCreateWithoutFindingsInput } from './data-audit-profile-create-without-findings.input';
import { Type } from 'class-transformer';
import { DataAuditProfileCreateOrConnectWithoutFindingsInput } from './data-audit-profile-create-or-connect-without-findings.input';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';

@InputType()
export class DataAuditProfileCreateNestedOneWithoutFindingsInput {

    @Field(() => DataAuditProfileCreateWithoutFindingsInput, {nullable:true})
    @Type(() => DataAuditProfileCreateWithoutFindingsInput)
    create?: DataAuditProfileCreateWithoutFindingsInput;

    @Field(() => DataAuditProfileCreateOrConnectWithoutFindingsInput, {nullable:true})
    @Type(() => DataAuditProfileCreateOrConnectWithoutFindingsInput)
    connectOrCreate?: DataAuditProfileCreateOrConnectWithoutFindingsInput;

    @Field(() => DataAuditProfileWhereUniqueInput, {nullable:true})
    @Type(() => DataAuditProfileWhereUniqueInput)
    connect?: Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>;
}
