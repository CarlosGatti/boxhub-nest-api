import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunUpdateWithoutFindingsInput } from './data-audit-run-update-without-findings.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateWithoutFindingsInput } from './data-audit-run-create-without-findings.input';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';

@InputType()
export class DataAuditRunUpsertWithoutFindingsInput {

    @Field(() => DataAuditRunUpdateWithoutFindingsInput, {nullable:false})
    @Type(() => DataAuditRunUpdateWithoutFindingsInput)
    update!: DataAuditRunUpdateWithoutFindingsInput;

    @Field(() => DataAuditRunCreateWithoutFindingsInput, {nullable:false})
    @Type(() => DataAuditRunCreateWithoutFindingsInput)
    create!: DataAuditRunCreateWithoutFindingsInput;

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;
}
