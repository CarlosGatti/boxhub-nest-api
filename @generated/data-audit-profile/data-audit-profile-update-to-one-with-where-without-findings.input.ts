import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditProfileWhereInput } from './data-audit-profile-where.input';
import { Type } from 'class-transformer';
import { DataAuditProfileUpdateWithoutFindingsInput } from './data-audit-profile-update-without-findings.input';

@InputType()
export class DataAuditProfileUpdateToOneWithWhereWithoutFindingsInput {

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    @Type(() => DataAuditProfileWhereInput)
    where?: DataAuditProfileWhereInput;

    @Field(() => DataAuditProfileUpdateWithoutFindingsInput, {nullable:false})
    @Type(() => DataAuditProfileUpdateWithoutFindingsInput)
    data!: DataAuditProfileUpdateWithoutFindingsInput;
}
