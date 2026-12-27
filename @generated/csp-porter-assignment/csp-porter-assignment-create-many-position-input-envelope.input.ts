import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateManyPositionInput } from './csp-porter-assignment-create-many-position.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentCreateManyPositionInputEnvelope {

    @Field(() => [CspPorterAssignmentCreateManyPositionInput], {nullable:false})
    @Type(() => CspPorterAssignmentCreateManyPositionInput)
    data!: Array<CspPorterAssignmentCreateManyPositionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
