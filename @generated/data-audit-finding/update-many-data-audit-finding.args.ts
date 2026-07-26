import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditFindingUpdateManyMutationInput } from './data-audit-finding-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DataAuditFindingWhereInput } from './data-audit-finding-where.input';

@ArgsType()
export class UpdateManyDataAuditFindingArgs {

    @Field(() => DataAuditFindingUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditFindingUpdateManyMutationInput)
    data!: DataAuditFindingUpdateManyMutationInput;

    @Field(() => DataAuditFindingWhereInput, {nullable:true})
    @Type(() => DataAuditFindingWhereInput)
    where?: DataAuditFindingWhereInput;
}
