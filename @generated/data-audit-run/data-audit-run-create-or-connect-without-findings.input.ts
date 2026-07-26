import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateWithoutFindingsInput } from './data-audit-run-create-without-findings.input';

@InputType()
export class DataAuditRunCreateOrConnectWithoutFindingsInput {

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditRunWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunCreateWithoutFindingsInput, {nullable:false})
    @Type(() => DataAuditRunCreateWithoutFindingsInput)
    create!: DataAuditRunCreateWithoutFindingsInput;
}
