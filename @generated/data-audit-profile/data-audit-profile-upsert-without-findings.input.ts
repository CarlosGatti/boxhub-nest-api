import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditProfileUpdateWithoutFindingsInput } from './data-audit-profile-update-without-findings.input';
import { Type } from 'class-transformer';
import { DataAuditProfileCreateWithoutFindingsInput } from './data-audit-profile-create-without-findings.input';
import { DataAuditProfileWhereInput } from './data-audit-profile-where.input';

@InputType()
export class DataAuditProfileUpsertWithoutFindingsInput {

    @Field(() => DataAuditProfileUpdateWithoutFindingsInput, {nullable:false})
    @Type(() => DataAuditProfileUpdateWithoutFindingsInput)
    update!: DataAuditProfileUpdateWithoutFindingsInput;

    @Field(() => DataAuditProfileCreateWithoutFindingsInput, {nullable:false})
    @Type(() => DataAuditProfileCreateWithoutFindingsInput)
    create!: DataAuditProfileCreateWithoutFindingsInput;

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    @Type(() => DataAuditProfileWhereInput)
    where?: DataAuditProfileWhereInput;
}
