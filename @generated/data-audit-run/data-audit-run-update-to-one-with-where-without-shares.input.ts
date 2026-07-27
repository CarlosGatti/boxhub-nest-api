import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';
import { Type } from 'class-transformer';
import { DataAuditRunUpdateWithoutSharesInput } from './data-audit-run-update-without-shares.input';

@InputType()
export class DataAuditRunUpdateToOneWithWhereWithoutSharesInput {

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;

    @Field(() => DataAuditRunUpdateWithoutSharesInput, {nullable:false})
    @Type(() => DataAuditRunUpdateWithoutSharesInput)
    data!: DataAuditRunUpdateWithoutSharesInput;
}
