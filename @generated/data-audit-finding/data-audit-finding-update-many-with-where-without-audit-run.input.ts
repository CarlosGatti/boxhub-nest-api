import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingScalarWhereInput } from './data-audit-finding-scalar-where.input';
import { Type } from 'class-transformer';
import { DataAuditFindingUpdateManyMutationInput } from './data-audit-finding-update-many-mutation.input';

@InputType()
export class DataAuditFindingUpdateManyWithWhereWithoutAuditRunInput {

    @Field(() => DataAuditFindingScalarWhereInput, {nullable:false})
    @Type(() => DataAuditFindingScalarWhereInput)
    where!: DataAuditFindingScalarWhereInput;

    @Field(() => DataAuditFindingUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditFindingUpdateManyMutationInput)
    data!: DataAuditFindingUpdateManyMutationInput;
}
