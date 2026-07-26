import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';
import { Type } from 'class-transformer';
import { DataAuditRunUpdateWithoutFindingsInput } from './data-audit-run-update-without-findings.input';

@InputType()
export class DataAuditRunUpdateToOneWithWhereWithoutFindingsInput {

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;

    @Field(() => DataAuditRunUpdateWithoutFindingsInput, {nullable:false})
    @Type(() => DataAuditRunUpdateWithoutFindingsInput)
    data!: DataAuditRunUpdateWithoutFindingsInput;
}
