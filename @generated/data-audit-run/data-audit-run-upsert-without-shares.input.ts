import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunUpdateWithoutSharesInput } from './data-audit-run-update-without-shares.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateWithoutSharesInput } from './data-audit-run-create-without-shares.input';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';

@InputType()
export class DataAuditRunUpsertWithoutSharesInput {

    @Field(() => DataAuditRunUpdateWithoutSharesInput, {nullable:false})
    @Type(() => DataAuditRunUpdateWithoutSharesInput)
    update!: DataAuditRunUpdateWithoutSharesInput;

    @Field(() => DataAuditRunCreateWithoutSharesInput, {nullable:false})
    @Type(() => DataAuditRunCreateWithoutSharesInput)
    create!: DataAuditRunCreateWithoutSharesInput;

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;
}
