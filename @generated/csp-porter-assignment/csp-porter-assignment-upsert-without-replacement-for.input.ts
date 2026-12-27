import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentUpdateWithoutReplacementForInput } from './csp-porter-assignment-update-without-replacement-for.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateWithoutReplacementForInput } from './csp-porter-assignment-create-without-replacement-for.input';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';

@InputType()
export class CspPorterAssignmentUpsertWithoutReplacementForInput {

    @Field(() => CspPorterAssignmentUpdateWithoutReplacementForInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateWithoutReplacementForInput)
    update!: CspPorterAssignmentUpdateWithoutReplacementForInput;

    @Field(() => CspPorterAssignmentCreateWithoutReplacementForInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutReplacementForInput)
    create!: CspPorterAssignmentCreateWithoutReplacementForInput;

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereInput)
    where?: CspPorterAssignmentWhereInput;
}
