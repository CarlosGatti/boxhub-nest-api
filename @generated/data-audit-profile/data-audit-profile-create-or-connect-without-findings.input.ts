import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditProfileWhereUniqueInput } from './data-audit-profile-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditProfileCreateWithoutFindingsInput } from './data-audit-profile-create-without-findings.input';

@InputType()
export class DataAuditProfileCreateOrConnectWithoutFindingsInput {

    @Field(() => DataAuditProfileWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditProfileWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditProfileWhereUniqueInput, 'id'>;

    @Field(() => DataAuditProfileCreateWithoutFindingsInput, {nullable:false})
    @Type(() => DataAuditProfileCreateWithoutFindingsInput)
    create!: DataAuditProfileCreateWithoutFindingsInput;
}
