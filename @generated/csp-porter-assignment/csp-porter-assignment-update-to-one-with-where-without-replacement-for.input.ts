import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentUpdateWithoutReplacementForInput } from './csp-porter-assignment-update-without-replacement-for.input';

@InputType()
export class CspPorterAssignmentUpdateToOneWithWhereWithoutReplacementForInput {

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereInput)
    where?: CspPorterAssignmentWhereInput;

    @Field(() => CspPorterAssignmentUpdateWithoutReplacementForInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateWithoutReplacementForInput)
    data!: CspPorterAssignmentUpdateWithoutReplacementForInput;
}
