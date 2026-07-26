import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditFindingCreateManyInput } from './data-audit-finding-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDataAuditFindingArgs {

    @Field(() => [DataAuditFindingCreateManyInput], {nullable:false})
    @Type(() => DataAuditFindingCreateManyInput)
    data!: Array<DataAuditFindingCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
