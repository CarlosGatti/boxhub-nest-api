import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';

@InputType()
export class DataAuditRunRelationFilter {

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    is?: DataAuditRunWhereInput;

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    isNot?: DataAuditRunWhereInput;
}
