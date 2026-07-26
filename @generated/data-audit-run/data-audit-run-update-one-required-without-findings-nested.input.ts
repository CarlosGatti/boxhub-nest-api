import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunCreateWithoutFindingsInput } from './data-audit-run-create-without-findings.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateOrConnectWithoutFindingsInput } from './data-audit-run-create-or-connect-without-findings.input';
import { DataAuditRunUpsertWithoutFindingsInput } from './data-audit-run-upsert-without-findings.input';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { DataAuditRunUpdateToOneWithWhereWithoutFindingsInput } from './data-audit-run-update-to-one-with-where-without-findings.input';

@InputType()
export class DataAuditRunUpdateOneRequiredWithoutFindingsNestedInput {

    @Field(() => DataAuditRunCreateWithoutFindingsInput, {nullable:true})
    @Type(() => DataAuditRunCreateWithoutFindingsInput)
    create?: DataAuditRunCreateWithoutFindingsInput;

    @Field(() => DataAuditRunCreateOrConnectWithoutFindingsInput, {nullable:true})
    @Type(() => DataAuditRunCreateOrConnectWithoutFindingsInput)
    connectOrCreate?: DataAuditRunCreateOrConnectWithoutFindingsInput;

    @Field(() => DataAuditRunUpsertWithoutFindingsInput, {nullable:true})
    @Type(() => DataAuditRunUpsertWithoutFindingsInput)
    upsert?: DataAuditRunUpsertWithoutFindingsInput;

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:true})
    @Type(() => DataAuditRunWhereUniqueInput)
    connect?: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunUpdateToOneWithWhereWithoutFindingsInput, {nullable:true})
    @Type(() => DataAuditRunUpdateToOneWithWhereWithoutFindingsInput)
    update?: DataAuditRunUpdateToOneWithWhereWithoutFindingsInput;
}
