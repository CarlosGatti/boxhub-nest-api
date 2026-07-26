import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditFindingWhereInput } from './data-audit-finding-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDataAuditFindingArgs {

    @Field(() => DataAuditFindingWhereInput, {nullable:true})
    @Type(() => DataAuditFindingWhereInput)
    where?: DataAuditFindingWhereInput;
}
